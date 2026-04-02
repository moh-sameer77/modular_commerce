import { hash } from 'bcryptjs';
import { PrismaClient, ProductStatus, ProductVisibility } from '@prisma/client';

import { defaultStoreConfig, sampleCategoryCards } from '@modular-commerce/config';

import { DEFAULT_STORE_SLUG } from '../src/modules/common/domain/constants/default-store.constants';

const prisma = new PrismaClient();

const enabledModules = ['catalog', 'cart', 'checkout', 'orders', 'payments', 'notifications', 'themes', 'dynamic-forms'];

const checkoutFieldLabels = {
  addressLine: {
    ar: 'العنوان',
    en: 'Address line'
  },
  city: {
    ar: 'المدينة',
    en: 'City'
  },
  fullName: {
    ar: 'الاسم الكامل',
    en: 'Full name'
  },
  notes: {
    ar: 'ملاحظات التوصيل',
    en: 'Delivery notes'
  },
  phone: {
    ar: 'رقم الهاتف',
    en: 'Phone number'
  }
} as const;

const checkoutFieldOrder = ['phone', 'fullName', 'city', 'addressLine', 'notes'] as const;

const products = [
  {
    basePrice: 18,
    categorySlug: 'skincare',
    compareAtPrice: 22,
    descriptions: {
      ar: 'سيروم يومي بتركيبة دافئة تمنح العناية حضوراً راقياً في الرف والطلب.',
      en: 'A warm daily serum designed for premium merchandising and repeat ordering.'
    },
    lowStockThreshold: 8,
    names: {
      ar: 'سيروم أمبر اليومي',
      en: 'Amber Daily Serum'
    },
    shortDescriptions: {
      ar: 'عناية يومية راقية بإحساس فاخر.',
      en: 'Premium daily care with a polished feel.'
    },
    sku: 'NC-AMBER-SERUM',
    slug: 'amber-daily-serum',
    stockQuantity: 42
  },
  {
    basePrice: 14.5,
    categorySlug: 'skincare',
    compareAtPrice: 17,
    descriptions: {
      ar: 'غسول ناعم بتقديم بصري نظيف ومناسب لتجربة تسوق مريحة على الجوال.',
      en: 'A soft cleanser with clean visual merchandising and mobile-friendly merchandising hooks.'
    },
    lowStockThreshold: 10,
    names: {
      ar: 'غسول سيدار النقي',
      en: 'Cedar Pure Cleanse'
    },
    shortDescriptions: {
      ar: 'غسول لطيف ومناسب للاستخدام المتكرر.',
      en: 'A gentle cleanser built for repeat use.'
    },
    sku: 'NC-CEDAR-CLEANSE',
    slug: 'cedar-pure-cleanse',
    stockQuantity: 58
  },
  {
    basePrice: 28,
    categorySlug: 'gift-boxes',
    compareAtPrice: 34,
    descriptions: {
      ar: 'صندوق هدايا جاهز بعناصر منتقاة لعرض موسمي أنيق وقابل للتخصيص.',
      en: 'A curated gift box for seasonal campaigns with premium presentation and easy customization.'
    },
    lowStockThreshold: 6,
    names: {
      ar: 'صندوق ريتوال الرملي',
      en: 'Dune Ritual Box'
    },
    shortDescriptions: {
      ar: 'هدية جاهزة بمظهر راقٍ.',
      en: 'A ready-to-gift premium set.'
    },
    sku: 'NC-DUNE-RITUAL',
    slug: 'dune-ritual-box',
    stockQuantity: 24
  },
  {
    basePrice: 16,
    categorySlug: 'home-living',
    compareAtPrice: 19,
    descriptions: {
      ar: 'معطر منزلي بطابع هادئ يرفع قيمة التجربة البصرية داخل المتجر والواجهة.',
      en: 'A calm home mist that strengthens visual merchandising across storefront sections.'
    },
    lowStockThreshold: 7,
    names: {
      ar: 'معطر لينن للمنزل',
      en: 'Linen Home Mist'
    },
    shortDescriptions: {
      ar: 'لمسة منزلية دافئة وأنيقة.',
      en: 'A warm and elegant home accent.'
    },
    sku: 'NC-LINEN-MIST',
    slug: 'linen-home-mist',
    stockQuantity: 31
  }
] as const;

async function seedStore() {
  const store = await prisma.store.upsert({
    create: {
      countryCode: defaultStoreConfig.market.countryCode,
      currencyCode: defaultStoreConfig.market.currencyCode,
      defaultLocale: defaultStoreConfig.locales.defaultLocale,
      name: defaultStoreConfig.storeName,
      slug: DEFAULT_STORE_SLUG
    },
    update: {
      countryCode: defaultStoreConfig.market.countryCode,
      currencyCode: defaultStoreConfig.market.currencyCode,
      defaultLocale: defaultStoreConfig.locales.defaultLocale,
      name: defaultStoreConfig.storeName
    },
    where: {
      slug: DEFAULT_STORE_SLUG
    }
  });

  await prisma.storeConfig.upsert({
    create: {
      branding: {
        countryName: defaultStoreConfig.market.countryName,
        storeName: defaultStoreConfig.storeName
      },
      checkoutConfig: {
        customerMode: 'guest-or-phone',
        taxRate: defaultStoreConfig.market.taxRate
      },
      enabledModules,
      paymentConfig: {
        availableMethods: defaultStoreConfig.paymentMethods,
        cod: {
          enabled: true
        },
        meps: {
          enabled: true,
          mode: 'redirect'
        }
      },
      shippingConfig: {
        fee: 2,
        flatRate: true
      },
      smsConfig: {
        enabled: false,
        otpEnabled: false,
        provider: 'mock'
      },
      smtpConfig: {
        enabled: true,
        host: 'localhost',
        port: 1025
      },
      storeId: store.id
    },
    update: {
      branding: {
        countryName: defaultStoreConfig.market.countryName,
        storeName: defaultStoreConfig.storeName
      },
      checkoutConfig: {
        customerMode: 'guest-or-phone',
        taxRate: defaultStoreConfig.market.taxRate
      },
      enabledModules,
      paymentConfig: {
        availableMethods: defaultStoreConfig.paymentMethods,
        cod: {
          enabled: true
        },
        meps: {
          enabled: true,
          mode: 'redirect'
        }
      },
      shippingConfig: {
        fee: 2,
        flatRate: true
      },
      smsConfig: {
        enabled: false,
        otpEnabled: false,
        provider: 'mock'
      },
      smtpConfig: {
        enabled: true,
        host: 'localhost',
        port: 1025
      }
    },
    where: {
      storeId: store.id
    }
  });

  await prisma.theme.upsert({
    create: {
      layout: {
        radius: defaultStoreConfig.theme.radius
      },
      name: defaultStoreConfig.theme.name,
      palette: defaultStoreConfig.theme.palette,
      storeId: store.id,
      typography: defaultStoreConfig.theme.fontStacks
    },
    update: {
      layout: {
        radius: defaultStoreConfig.theme.radius
      },
      name: defaultStoreConfig.theme.name,
      palette: defaultStoreConfig.theme.palette,
      typography: defaultStoreConfig.theme.fontStacks
    },
    where: {
      storeId: store.id
    }
  });

  await prisma.shippingMethod.upsert({
    create: {
      code: 'flat-standard',
      config: {
        notes: 'Jordan flat delivery'
      },
      fee: 2,
      isActive: true,
      isCodAllowed: true,
      name: 'Flat standard',
      storeId: store.id
    },
    update: {
      fee: 2,
      isActive: true,
      isCodAllowed: true,
      name: 'Flat standard'
    },
    where: {
      storeId_code: {
        code: 'flat-standard',
        storeId: store.id
      }
    }
  });

  const checkoutForm = await prisma.formDefinition.upsert({
    create: {
      isActive: true,
      name: 'Checkout form',
      storeId: store.id,
      target: 'CHECKOUT'
    },
    update: {
      isActive: true,
      name: 'Checkout form'
    },
    where: {
      storeId_target: {
        storeId: store.id,
        target: 'CHECKOUT'
      }
    }
  });

  for (const [index, fieldKey] of checkoutFieldOrder.entries()) {
    await prisma.formField.upsert({
      create: {
        formDefinitionId: checkoutForm.id,
        isRequired: fieldKey !== 'notes',
        key: fieldKey,
        label: checkoutFieldLabels[fieldKey],
        placeholder: checkoutFieldLabels[fieldKey],
        sortOrder: index,
        type: fieldKey === 'notes' ? 'TEXTAREA' : fieldKey === 'phone' ? 'PHONE' : 'TEXT'
      },
      update: {
        isRequired: fieldKey !== 'notes',
        label: checkoutFieldLabels[fieldKey],
        placeholder: checkoutFieldLabels[fieldKey],
        sortOrder: index,
        type: fieldKey === 'notes' ? 'TEXTAREA' : fieldKey === 'phone' ? 'PHONE' : 'TEXT'
      },
      where: {
        formDefinitionId_key: {
          formDefinitionId: checkoutForm.id,
          key: fieldKey
        }
      }
    });
  }

  return store;
}

async function seedAdminSecurity() {
  const permissionKeys = ['dashboard.view', 'catalog.manage', 'orders.manage', 'settings.manage', 'notifications.view'] as const;

  const permissions = await Promise.all(
    permissionKeys.map((key) =>
      prisma.permission.upsert({
        create: {
          description: key,
          key
        },
        update: {
          description: key
        },
        where: {
          key
        }
      })
    )
  );

  const role = await prisma.role.upsert({
    create: {
      description: 'Full administrative access',
      name: 'super-admin'
    },
    update: {
      description: 'Full administrative access'
    },
    where: {
      name: 'super-admin'
    }
  });

  for (const permission of permissions) {
    await prisma.rolePermission.upsert({
      create: {
        permissionId: permission.id,
        roleId: role.id
      },
      update: {},
      where: {
        roleId_permissionId: {
          permissionId: permission.id,
          roleId: role.id
        }
      }
    });
  }

  const email = process.env.ADMIN_SEED_EMAIL ?? 'admin@noor-commerce.local';
  const passwordHash = await hash(process.env.ADMIN_SEED_PASSWORD ?? 'Admin123!', 10);
  const admin = await prisma.user.upsert({
    create: {
      displayName: 'Platform Administrator',
      email,
      isActive: true,
      passwordHash
    },
    update: {
      displayName: 'Platform Administrator',
      isActive: true,
      passwordHash
    },
    where: {
      email
    }
  });

  await prisma.userRole.upsert({
    create: {
      roleId: role.id,
      userId: admin.id
    },
    update: {},
    where: {
      userId_roleId: {
        roleId: role.id,
        userId: admin.id
      }
    }
  });
}

async function seedCategories(storeId: string) {
  const categories = new Map<string, { id: string; slug: string }>();

  for (const [index, category] of sampleCategoryCards.entries()) {
    const record = await prisma.category.upsert({
      create: {
        isActive: true,
        slug: category.id,
        sortOrder: index,
        storeId,
        translations: {
          create: [
            {
              description: category.summary.en,
              locale: 'en',
              name: category.label.en
            },
            {
              description: category.summary.ar,
              locale: 'ar',
              name: category.label.ar
            }
          ]
        }
      },
      update: {
        isActive: true,
        sortOrder: index
      },
      where: {
        storeId_slug: {
          slug: category.id,
          storeId
        }
      }
    });

    await prisma.categoryTranslation.upsert({
      create: {
        categoryId: record.id,
        description: category.summary.en,
        locale: 'en',
        name: category.label.en
      },
      update: {
        description: category.summary.en,
        name: category.label.en
      },
      where: {
        categoryId_locale: {
          categoryId: record.id,
          locale: 'en'
        }
      }
    });

    await prisma.categoryTranslation.upsert({
      create: {
        categoryId: record.id,
        description: category.summary.ar,
        locale: 'ar',
        name: category.label.ar
      },
      update: {
        description: category.summary.ar,
        name: category.label.ar
      },
      where: {
        categoryId_locale: {
          categoryId: record.id,
          locale: 'ar'
        }
      }
    });

    categories.set(category.id, {
      id: record.id,
      slug: record.slug
    });
  }

  return categories;
}

async function seedProducts(storeId: string, categories: Map<string, { id: string }>) {
  for (const product of products) {
    const category = categories.get(product.categorySlug);
    if (!category) {
      continue;
    }

    const record = await prisma.product.upsert({
      create: {
        basePrice: product.basePrice,
        categories: {
          connect: [{ id: category.id }]
        },
        compareAtPrice: product.compareAtPrice,
        sku: product.sku,
        slug: product.slug,
        status: ProductStatus.PUBLISHED,
        storeId,
        translations: {
          create: [
            {
              description: product.descriptions.en,
              locale: 'en',
              name: product.names.en,
              shortDescription: product.shortDescriptions.en
            },
            {
              description: product.descriptions.ar,
              locale: 'ar',
              name: product.names.ar,
              shortDescription: product.shortDescriptions.ar
            }
          ]
        },
        visibility: ProductVisibility.PUBLIC
      },
      update: {
        basePrice: product.basePrice,
        categories: {
          set: [{ id: category.id }]
        },
        compareAtPrice: product.compareAtPrice,
        status: ProductStatus.PUBLISHED,
        visibility: ProductVisibility.PUBLIC
      },
      where: {
        sku: product.sku
      }
    });

    await prisma.productTranslation.upsert({
      create: {
        description: product.descriptions.en,
        locale: 'en',
        name: product.names.en,
        productId: record.id,
        shortDescription: product.shortDescriptions.en
      },
      update: {
        description: product.descriptions.en,
        name: product.names.en,
        shortDescription: product.shortDescriptions.en
      },
      where: {
        productId_locale: {
          locale: 'en',
          productId: record.id
        }
      }
    });

    await prisma.productTranslation.upsert({
      create: {
        description: product.descriptions.ar,
        locale: 'ar',
        name: product.names.ar,
        productId: record.id,
        shortDescription: product.shortDescriptions.ar
      },
      update: {
        description: product.descriptions.ar,
        name: product.names.ar,
        shortDescription: product.shortDescriptions.ar
      },
      where: {
        productId_locale: {
          locale: 'ar',
          productId: record.id
        }
      }
    });

    const variant = await prisma.productVariant.upsert({
      create: {
        isActive: true,
        price: product.basePrice,
        productId: record.id,
        sku: `${product.sku}-DEFAULT`,
        title: 'Default'
      },
      update: {
        isActive: true,
        price: product.basePrice,
        title: 'Default'
      },
      where: {
        sku: `${product.sku}-DEFAULT`
      }
    });

    await prisma.inventory.upsert({
      create: {
        lowStockThreshold: product.lowStockThreshold,
        productVariantId: variant.id,
        quantityAvailable: product.stockQuantity
      },
      update: {
        lowStockThreshold: product.lowStockThreshold,
        quantityAvailable: product.stockQuantity
      },
      where: {
        productVariantId: variant.id
      }
    });
  }
}

async function main() {
  const store = await seedStore();
  await seedAdminSecurity();
  const categories = await seedCategories(store.id);
  await seedProducts(store.id, categories);
}

void main()
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
