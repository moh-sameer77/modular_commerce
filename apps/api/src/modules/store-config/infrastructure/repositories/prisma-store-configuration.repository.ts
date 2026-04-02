import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FieldType, FormTarget as PrismaFormTarget, type Prisma } from '@prisma/client';

import type { AppLocale, FormTarget, LocalizedValue, StoreTheme } from '@modular-commerce/types';

import {
  defaultStoreConfig,
  defaultStoreForms,
  mergeClientContent,
  mergeStoreBranding,
  mergeStoreTheme
} from '@modular-commerce/config';

import { DEFAULT_STORE_SLUG } from '@/modules/common/domain/constants/default-store.constants';
import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import type {
  CreateStoreFormFieldInput,
  CheckoutFieldConfiguration,
  StoreFormDefinitionConfiguration,
  StoreConfiguration,
  UpdateCheckoutFieldInput,
  UpdateStoreConfigurationInput
} from '@/modules/store-config/domain/entities/store-configuration.entity';
import type { StoreConfigurationRepository } from '@/modules/store-config/domain/repositories/store-configuration.repository';

type PaymentConfig = {
  availableMethods?: string[];
};

type StoreConfigurationCache = {
  expiresAt: number;
  value: StoreConfiguration;
};

@Injectable()
export class PrismaStoreConfigurationRepository implements StoreConfigurationRepository {
  private readonly cacheTtlMs = 60_000;
  private configurationCache: StoreConfigurationCache | null = null;

  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async getCurrent(): Promise<StoreConfiguration> {
    if (this.configurationCache && this.configurationCache.expiresAt > Date.now()) {
      return this.configurationCache.value;
    }

    const store = await this.getStoreWithConfig();

    if (!store) {
      return this.setCache({
        branding: defaultStoreConfig.branding,
        content: defaultStoreConfig.content,
        countryCode: defaultStoreConfig.market.countryCode,
        countryName: defaultStoreConfig.market.countryName,
        currencyCode: defaultStoreConfig.market.currencyCode,
        customerOtpEnabled: false,
        defaultLocale: defaultStoreConfig.locales.defaultLocale,
        enabledModules: ['catalog', 'cart', 'checkout', 'orders', 'payments', 'notifications'],
        market: defaultStoreConfig.market.countryCode,
        paymentMethods: defaultStoreConfig.paymentMethods,
        shippingFee: 2,
        storeId: 'seed-required',
        storeName: defaultStoreConfig.storeName,
        storeSlug: DEFAULT_STORE_SLUG,
        supportedLocales: defaultStoreConfig.locales.supported,
        taxRate: defaultStoreConfig.market.taxRate,
        theme: defaultStoreConfig.theme,
        themeName: defaultStoreConfig.theme.name
      });
    }

    const branding = this.toJsonObject(store.storeConfig?.branding ?? null);
    const checkoutConfig = this.toJsonObject(store.storeConfig?.checkoutConfig ?? null);
    const shippingConfig = this.toJsonObject(store.storeConfig?.shippingConfig ?? null);
    const smsConfig = this.toJsonObject(store.storeConfig?.smsConfig ?? null);
    const paymentConfig = this.toJsonObject(store.storeConfig?.paymentConfig ?? null) as PaymentConfig;
    const enabledModules = this.toStringArray(store.storeConfig?.enabledModules ?? null);
    const theme = this.toStoreTheme(store.theme?.name ?? defaultStoreConfig.theme.name, store.theme?.palette ?? null, store.theme?.typography ?? null, store.theme?.layout ?? null);
    const content = mergeClientContent(branding.content);
    const configuration = {
      branding: mergeStoreBranding(branding),
      content,
      countryCode: store.countryCode,
      countryName: this.toLocalizedValue(branding.countryName, defaultStoreConfig.market.countryName),
      currencyCode: store.currencyCode,
      defaultLocale: (store.defaultLocale as AppLocale) ?? defaultStoreConfig.locales.defaultLocale,
      enabledModules: enabledModules.length > 0 ? enabledModules : ['catalog', 'cart', 'checkout', 'orders', 'payments', 'notifications'],
      market: store.countryCode,
      customerOtpEnabled: smsConfig.otpEnabled === true,
      paymentMethods:
        paymentConfig.availableMethods && paymentConfig.availableMethods.length > 0
          ? paymentConfig.availableMethods
          : defaultStoreConfig.paymentMethods,
      storeId: store.id,
      storeName: store.name,
      storeSlug: store.slug,
      supportedLocales: defaultStoreConfig.locales.supported,
      shippingFee: this.toNumber(shippingConfig.fee, 2),
      taxRate: this.toNumber(checkoutConfig.taxRate, defaultStoreConfig.market.taxRate),
      theme,
      themeName: theme.name
    };

    return this.setCache(configuration);
  }

  async listCheckoutFields(): Promise<CheckoutFieldConfiguration[]> {
    const checkoutForm = await this.getFormDefinitionOrThrow('CHECKOUT');

    return checkoutForm.fields.map((field) => this.toFieldConfiguration(field));
  }

  async listForms(): Promise<StoreFormDefinitionConfiguration[]> {
    const store = await this.getStoreOrThrow();
    await this.ensureDefaultForms(store.id);

    const forms = await this.prisma.formDefinition.findMany({
      include: {
        fields: {
          orderBy: {
            sortOrder: 'asc'
          }
        }
      },
      orderBy: {
        createdAt: 'asc'
      },
      where: {
        storeId: store.id
      }
    });

    return forms.map((form) => ({
      fields: form.fields.map((field) => this.toFieldConfiguration(field)),
      id: form.id,
      isActive: form.isActive,
      name: {
        ar: this.getDefaultFormName(form.target as FormTarget).ar,
        en: this.getDefaultFormName(form.target as FormTarget).en
      },
      target: form.target as FormTarget
    }));
  }

  async createFormField(target: FormTarget, input: CreateStoreFormFieldInput): Promise<CheckoutFieldConfiguration> {
    const form = await this.getFormDefinitionOrThrow(target);
    const nextSortOrder = input.sortOrder ?? form.fields.length;
    const fallbackLabel = this.humanizeFieldKey(input.key);
    const localizedLabel = {
      ar: input.label?.ar ?? fallbackLabel,
      en: input.label?.en ?? fallbackLabel
    };

    const created = await this.prisma.formField.create({
      data: {
        formDefinitionId: form.id,
        helpText: {
          ar: input.helpText?.ar ?? '',
          en: input.helpText?.en ?? ''
        },
        isRequired: input.required ?? false,
        key: input.key,
        label: localizedLabel,
        placeholder: {
          ar: input.placeholder?.ar ?? localizedLabel.ar,
          en: input.placeholder?.en ?? localizedLabel.en
        },
        sortOrder: nextSortOrder,
        type: this.toPrismaFieldType(input.type)
      }
    });

    return this.toFieldConfiguration(created);
  }

  async updateCheckoutField(fieldId: string, input: UpdateCheckoutFieldInput): Promise<CheckoutFieldConfiguration> {
    const existing = await this.prisma.formField.findUnique({
      where: {
        id: fieldId
      }
    });

    if (!existing) {
      throw new NotFoundException(`Checkout field '${fieldId}' was not found.`);
    }

    const currentLabel = this.toLocalizedValue(existing.label, { ar: '', en: '' });
    const currentPlaceholder = this.toLocalizedValue(existing.placeholder, currentLabel);
    const currentHelpText = this.toLocalizedValue(existing.helpText, { ar: '', en: '' });
    const fieldUpdateData: Prisma.FormFieldUpdateInput = {};

    if (input.required !== undefined) {
      fieldUpdateData.isRequired = input.required;
    }

    if (input.key !== undefined) {
      fieldUpdateData.key = input.key;
    }

    if (input.label) {
      fieldUpdateData.label = {
        ar: input.label.ar ?? currentLabel.ar,
        en: input.label.en ?? currentLabel.en
      };
    }

    if (input.placeholder) {
      fieldUpdateData.placeholder = {
        ar: input.placeholder.ar ?? currentPlaceholder.ar,
        en: input.placeholder.en ?? currentPlaceholder.en
      };
    }

    if (input.helpText) {
      fieldUpdateData.helpText = {
        ar: input.helpText.ar ?? currentHelpText.ar,
        en: input.helpText.en ?? currentHelpText.en
      };
    }

    if (input.sortOrder !== undefined) {
      fieldUpdateData.sortOrder = input.sortOrder;
    }

    if (input.type !== undefined) {
      fieldUpdateData.type = this.toPrismaFieldType(input.type);
    }

    const updated = await this.prisma.formField.update({
      data: fieldUpdateData,
      where: {
        id: fieldId
      }
    });

    return this.toFieldConfiguration(updated);
  }

  async deleteFormField(fieldId: string): Promise<void> {
    await this.prisma.formField.delete({
      where: {
        id: fieldId
      }
    });
  }

  async updateCurrent(input: UpdateStoreConfigurationInput): Promise<StoreConfiguration> {
    const store = await this.getStoreOrThrow();
    const existingStoreConfig = store.storeConfig ??
      (await this.prisma.storeConfig.create({
        data: {
          branding: {
            content: defaultStoreConfig.content,
            countryName: defaultStoreConfig.market.countryName,
            logo: defaultStoreConfig.branding.logo,
            storeName: store.name,
            wordmark: defaultStoreConfig.branding.wordmark
          },
          checkoutConfig: {
            taxRate: defaultStoreConfig.market.taxRate
          },
          enabledModules: ['catalog', 'cart', 'checkout', 'orders', 'payments', 'notifications'],
          paymentConfig: {
            availableMethods: defaultStoreConfig.paymentMethods
          },
          shippingConfig: {
            fee: 2
          },
          smsConfig: {
            otpEnabled: false,
            provider: 'mock'
          },
          smtpConfig: {},
          storeId: store.id
        }
      }));

    const currentCheckoutConfig = this.toJsonObject(existingStoreConfig.checkoutConfig);
    const currentBranding = this.toJsonObject(existingStoreConfig.branding);
    const currentContent = mergeClientContent(currentBranding.content);
    const currentPaymentConfig = this.toJsonObject(existingStoreConfig.paymentConfig);
    const currentShippingConfig = this.toJsonObject(existingStoreConfig.shippingConfig);
    const currentSmsConfig = this.toJsonObject(existingStoreConfig.smsConfig);
    const currentTheme = this.toStoreTheme(
      store.theme?.name ?? defaultStoreConfig.theme.name,
      store.theme?.palette ?? null,
      store.theme?.typography ?? null,
      store.theme?.layout ?? null
    );
    const nextTheme = mergeStoreTheme(currentTheme, {
      ...(this.toJsonObject(input.theme ?? null)),
      ...(input.themeName !== undefined ? { name: input.themeName } : {})
    });
    const nextContent = input.content ? mergeClientContent({ ...currentContent, ...input.content }) : currentContent;
    const nextBranding = mergeStoreBranding(this.mergeBrandingInput(currentBranding, input.branding));

    await this.prisma.storeConfig.update({
      data: {
        branding: {
          ...currentBranding,
          content: nextContent,
          logo: nextBranding.logo,
          wordmark: nextBranding.wordmark
        },
        checkoutConfig: {
          ...currentCheckoutConfig,
          ...(input.taxRate !== undefined ? { taxRate: input.taxRate } : {})
        },
        paymentConfig: {
          ...currentPaymentConfig,
          ...(input.paymentMethods ? { availableMethods: input.paymentMethods } : {})
        },
        shippingConfig: {
          ...currentShippingConfig,
          ...(input.shippingFee !== undefined ? { fee: input.shippingFee } : {})
        },
        smsConfig: {
          ...currentSmsConfig,
          ...(input.customerOtpEnabled !== undefined ? { otpEnabled: input.customerOtpEnabled } : {})
        }
      },
      where: {
        storeId: store.id
      }
    });

    if (input.storeName !== undefined && input.storeName !== store.name) {
      await this.prisma.store.update({
        data: {
          name: input.storeName
        },
        where: {
          id: store.id
        }
      });
    }

    if (input.themeName !== undefined || input.theme !== undefined) {
      if (store.theme) {
        await this.prisma.theme.update({
          data: {
            layout: {
              radius: nextTheme.radius
            },
            name: nextTheme.name,
            palette: nextTheme.palette,
            typography: nextTheme.fontStacks
          },
          where: {
            storeId: store.id
          }
        });
      } else {
        await this.prisma.theme.create({
          data: {
            layout: {
              radius: nextTheme.radius
            },
            name: nextTheme.name,
            palette: nextTheme.palette,
            storeId: store.id,
            typography: nextTheme.fontStacks
          }
        });
      }
    }

    this.invalidateCache();

    return this.getCurrent();
  }

  private async getFormDefinitionOrThrow(target: FormTarget) {
    const store = await this.getStoreOrThrow();
    await this.ensureDefaultForms(store.id);

    const form = await this.prisma.formDefinition.findFirst({
      include: {
        fields: {
          orderBy: {
            sortOrder: 'asc'
          }
        }
      },
      where: {
        storeId: store.id,
        target: target as PrismaFormTarget
      }
    });

    if (!form) {
      throw new NotFoundException(`Form '${target}' was not found.`);
    }

    return form;
  }

  private async getStoreOrThrow() {
    const store = await this.getStoreWithConfig();

    if (!store) {
      throw new NotFoundException('Default store was not found.');
    }

    return store;
  }

  private getStoreWithConfig() {
    return this.prisma.store.findUnique({
      include: {
        storeConfig: true,
        theme: true
      },
      where: {
        slug: DEFAULT_STORE_SLUG
      }
    });
  }

  private invalidateCache() {
    this.configurationCache = null;
  }

  private setCache(value: StoreConfiguration) {
    this.configurationCache = {
      expiresAt: Date.now() + this.cacheTtlMs,
      value
    };

    return value;
  }

  private async ensureDefaultForms(storeId: string) {
    for (const formTemplate of defaultStoreForms) {
      const form = await this.prisma.formDefinition.upsert({
        create: {
          isActive: formTemplate.isActive,
          name: formTemplate.name.en,
          storeId,
          target: formTemplate.target as PrismaFormTarget
        },
        update: {},
        where: {
          storeId_target: {
            storeId,
            target: formTemplate.target as PrismaFormTarget
          }
        }
      });

      for (const field of formTemplate.fields) {
        await this.prisma.formField.upsert({
          create: {
            formDefinitionId: form.id,
            helpText: field.helpText,
            isRequired: field.required,
            key: field.key,
            label: field.label,
            placeholder: field.placeholder,
            sortOrder: field.sortOrder,
            type: this.toPrismaFieldType(field.type)
          },
          update: {},
          where: {
            formDefinitionId_key: {
              formDefinitionId: form.id,
              key: field.key
            }
          }
        });
      }
    }
  }

  private mergeBrandingInput(currentBranding: Prisma.JsonObject, inputBranding: unknown) {
    const logo = this.toJsonObject(currentBranding.logo);
    const wordmark = this.toJsonObject(currentBranding.wordmark);
    const brandingInput = this.toJsonObject(inputBranding);
    const logoInput = this.toJsonObject(brandingInput.logo);
    const wordmarkInput = this.toJsonObject(brandingInput.wordmark);

    return {
      ...currentBranding,
      ...brandingInput,
      ...(Object.keys(logoInput).length > 0 ? { logo: { ...logo, ...logoInput } } : {}),
      ...(Object.keys(wordmarkInput).length > 0 ? { wordmark: { ...wordmark, ...wordmarkInput } } : {})
    };
  }

  private toStoreTheme(
    name: string,
    palette: Prisma.JsonValue | null,
    typography: Prisma.JsonValue | null,
    layout: Prisma.JsonValue | null
  ): StoreTheme {
    return mergeStoreTheme(defaultStoreConfig.theme, {
      fontStacks: this.toJsonObject(typography),
      name,
      palette: this.toJsonObject(palette),
      radius: this.toString(this.toJsonObject(layout).radius, defaultStoreConfig.theme.radius)
    });
  }

  private getDefaultFormName(target: FormTarget) {
    return defaultStoreForms.find((form: (typeof defaultStoreForms)[number]) => form.target === target)?.name ?? { ar: target, en: target };
  }

  private toFieldConfiguration(field: {
    helpText: Prisma.JsonValue | null;
    id: string;
    isRequired: boolean;
    key: string;
    label: Prisma.JsonValue;
    placeholder: Prisma.JsonValue | null;
    sortOrder: number;
    type: FieldType;
  }): CheckoutFieldConfiguration {
    const label = this.toLocalizedValue(field.label, { ar: '', en: '' });

    return {
      helpText: this.toLocalizedValue(field.helpText, { ar: '', en: '' }),
      id: field.id,
      key: field.key,
      label,
      placeholder: this.toLocalizedValue(field.placeholder, label),
      required: field.isRequired,
      sortOrder: field.sortOrder,
      type: field.type.toLowerCase() as CheckoutFieldConfiguration['type']
    };
  }

  private toPrismaFieldType(type: CheckoutFieldConfiguration['type']) {
    return type.toUpperCase() as FieldType;
  }

  private humanizeFieldKey(key: string) {
    return key
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  }

  private toJsonObject(value: unknown): Prisma.JsonObject {
    return value && typeof value === 'object' && !Array.isArray(value) ? (value as Prisma.JsonObject) : {};
  }

  private toLocalizedValue(value: Prisma.JsonValue | undefined, fallback: LocalizedValue<string>): LocalizedValue<string> {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      const record = value as Record<string, Prisma.JsonValue>;

      return {
        ar: typeof record.ar === 'string' ? record.ar : fallback.ar,
        en: typeof record.en === 'string' ? record.en : fallback.en
      };
    }

    return fallback;
  }

  private toNumber(value: Prisma.JsonValue | undefined, fallback: number): number {
    return typeof value === 'number' ? value : fallback;
  }

  private toString(value: Prisma.JsonValue | undefined, fallback: string): string {
    return typeof value === 'string' ? value : fallback;
  }

  private toStringArray(value: Prisma.JsonValue | null): string[] {
    return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : [];
  }
}
