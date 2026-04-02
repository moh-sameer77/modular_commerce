import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ProductStatus, ProductVisibility, type Prisma } from '@prisma/client';

import type { AppLocale } from '@modular-commerce/types';

import { DEFAULT_STORE_SLUG } from '@/modules/common/domain/constants/default-store.constants';
import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import type {
  AdminCatalogCategory,
  AdminCatalogProduct,
  CatalogCategoryInput,
  CatalogCategoryUpdateInput,
  CatalogProductInput,
  CatalogProductUpdateInput,
  CatalogSummary,
  LocalizedOptionalText,
  LocalizedText,
  StorefrontCatalogSnapshot,
  StorefrontCategoryCard,
  StorefrontProductCard,
  StorefrontProductDetail
} from '@/modules/catalog/domain/entities/catalog-summary.entity';
import type { CatalogRepository } from '@/modules/catalog/domain/repositories/catalog.repository';

type CategoryRecord = Prisma.CategoryGetPayload<{
  include: {
    _count: {
      select: {
        products: true;
      };
    };
    translations: true;
  };
}>;

type ProductRecord = Prisma.ProductGetPayload<{
  include: {
    categories: {
      include: {
        _count: {
          select: {
            products: true;
          };
        };
        translations: true;
      };
    };
    images: {
      orderBy: {
        sortOrder: 'asc';
      };
      take: 1;
    };
    translations: true;
    variants: {
      include: {
        inventory: true;
      };
      orderBy: {
        createdAt: 'asc';
      };
      take: 1;
    };
  };
}>;

const PRODUCT_INCLUDE = {
  categories: {
    include: {
      _count: {
        select: {
          products: true
        }
      },
      translations: true
    }
  },
  images: {
    orderBy: {
      sortOrder: 'asc' as const
    },
    take: 1
  },
  translations: true,
  variants: {
    include: {
      inventory: true
    },
    orderBy: {
      createdAt: 'asc' as const
    },
    take: 1
  }
} satisfies Prisma.ProductInclude;

@Injectable()
export class PrismaCatalogRepository implements CatalogRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async createCategory(input: CatalogCategoryInput): Promise<AdminCatalogCategory> {
    const store = await this.getStoreOrThrow();

    const category = await this.prisma.$transaction(async (transaction) => {
      const created = await transaction.category.create({
        data: {
          isActive: input.isActive,
          slug: input.slug,
          sortOrder: input.sortOrder,
          storeId: store.id
        }
      });

      await this.upsertCategoryTranslations(transaction, created.id, input.name, input.description);

      return transaction.category.findUniqueOrThrow({
        include: {
          _count: {
            select: {
              products: true
            }
          },
          translations: true
        },
        where: {
          id: created.id
        }
      });
    });

    return this.mapAdminCategory(category);
  }

  async createProduct(input: CatalogProductInput): Promise<AdminCatalogProduct> {
    const store = await this.getStoreOrThrow();
    await this.assertCategoriesBelongToStore(input.categoryIds, store.id);

    const product = await this.prisma.$transaction(async (transaction) => {
      const created = await transaction.product.create({
        data: {
          basePrice: input.basePrice,
          categories: {
            connect: input.categoryIds.map((id) => ({ id }))
          },
          compareAtPrice: input.compareAtPrice,
          sku: input.sku,
          slug: input.slug,
          status: input.status,
          storeId: store.id,
          visibility: input.visibility
        }
      });

      await this.upsertProductTranslations(transaction, created.id, input.name, input.description, input.shortDescription);
      await this.upsertDefaultVariant(transaction, created.id, input.sku, input.basePrice, input.stockQuantity, input.lowStockThreshold);
      await this.syncPrimaryImage(transaction, created.id, input.imageUrl);

      return transaction.product.findUniqueOrThrow({
        include: PRODUCT_INCLUDE,
        where: {
          id: created.id
        }
      });
    });

    return this.mapAdminProduct(product);
  }

  async getSummary(): Promise<CatalogSummary> {
    const store = await this.getStoreOrThrow();

    const [categories, productsReady, variantsReady] = await Promise.all([
      this.prisma.category.findMany({
        include: {
          _count: {
            select: {
              products: true
            }
          },
          translations: true
        },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
        where: {
          deletedAt: null,
          storeId: store.id
        }
      }),
      this.prisma.product.count({
        where: {
          deletedAt: null,
          storeId: store.id
        }
      }),
      this.prisma.productVariant.count({
        where: {
          product: {
            storeId: store.id
          }
        }
      })
    ]);

    return {
      categories: categories.map((category) => ({
        id: category.id,
        label: this.resolveLocalizedValue(category.translations, 'en', 'name') ?? category.slug,
        productCount: category._count.products,
        slug: category.slug
      })),
      market: store.countryCode,
      productsReady,
      storeName: store.name,
      variantsReady
    };
  }

  async getStorefrontCatalog(locale: AppLocale): Promise<StorefrontCatalogSnapshot> {
    const store = await this.getStoreOrThrow();

    const [categories, featuredProducts] = await Promise.all([
      this.prisma.category.findMany({
        include: {
          _count: {
            select: {
              products: true
            }
          },
          translations: true
        },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
        take: 3,
        where: {
          deletedAt: null,
          isActive: true,
          storeId: store.id
        }
      }),
      this.prisma.product.findMany({
        include: PRODUCT_INCLUDE,
        orderBy: [{ updatedAt: 'desc' }, { createdAt: 'desc' }],
        take: 3,
        where: {
          deletedAt: null,
          status: ProductStatus.PUBLISHED,
          storeId: store.id,
          visibility: ProductVisibility.PUBLIC
        }
      })
    ]);

    return {
      categories: categories.map((category) => this.mapStorefrontCategory(category, locale)),
      currencyCode: store.currencyCode,
      featuredProducts: featuredProducts.map((product) => this.mapStorefrontProduct(product, locale)),
      locale,
      storeName: store.name
    };
  }

  async getStorefrontProductBySlug(slug: string, locale: AppLocale): Promise<StorefrontProductDetail> {
    const store = await this.getStoreOrThrow();
    const product = await this.prisma.product.findFirst({
      include: PRODUCT_INCLUDE,
      where: {
        deletedAt: null,
        slug,
        status: ProductStatus.PUBLISHED,
        storeId: store.id,
        visibility: ProductVisibility.PUBLIC
      }
    });

    if (!product) {
      throw new NotFoundException(`Published product '${slug}' was not found.`);
    }

    return this.mapStorefrontProductDetail(product, locale);
  }

  async listCategories(): Promise<AdminCatalogCategory[]> {
    const store = await this.getStoreOrThrow();
    const categories = await this.prisma.category.findMany({
      include: {
        _count: {
          select: {
            products: true
          }
        },
        translations: true
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      where: {
        deletedAt: null,
        storeId: store.id
      }
    });

    return categories.map((category) => this.mapAdminCategory(category));
  }

  async listProducts(): Promise<AdminCatalogProduct[]> {
    const store = await this.getStoreOrThrow();
    const products = await this.prisma.product.findMany({
      include: PRODUCT_INCLUDE,
      orderBy: [{ createdAt: 'desc' }],
      where: {
        deletedAt: null,
        storeId: store.id
      }
    });

    return products.map((product) => this.mapAdminProduct(product));
  }

  async listStorefrontProducts(locale: AppLocale): Promise<StorefrontProductCard[]> {
    const store = await this.getStoreOrThrow();
    const products = await this.prisma.product.findMany({
      include: PRODUCT_INCLUDE,
      orderBy: [{ updatedAt: 'desc' }, { createdAt: 'desc' }],
      where: {
        deletedAt: null,
        status: ProductStatus.PUBLISHED,
        storeId: store.id,
        visibility: ProductVisibility.PUBLIC
      }
    });

    return products.map((product) => this.mapStorefrontProduct(product, locale));
  }

  async updateCategory(id: string, input: CatalogCategoryUpdateInput): Promise<AdminCatalogCategory> {
    const store = await this.getStoreOrThrow();
    await this.getCategoryOrThrow(id, store.id);

    const category = await this.prisma.$transaction(async (transaction) => {
      const categoryUpdateData: Prisma.CategoryUpdateInput = {};

      if (input.isActive !== undefined) {
        categoryUpdateData.isActive = input.isActive;
      }

      if (input.slug !== undefined) {
        categoryUpdateData.slug = input.slug;
      }

      if (input.sortOrder !== undefined) {
        categoryUpdateData.sortOrder = input.sortOrder;
      }

      const updated = await transaction.category.update({
        data: categoryUpdateData,
        where: {
          id
        }
      });

      if (input.name || input.description) {
        const currentTranslations = await transaction.categoryTranslation.findMany({
          where: {
            categoryId: id
          }
        });

        await this.upsertCategoryTranslations(
          transaction,
          id,
          this.mergeLocalizedText(this.toLocalizedText(currentTranslations, 'name'), input.name),
          this.mergeLocalizedOptionalText(
            this.toLocalizedOptionalText(currentTranslations, 'description'),
            input.description
          )
        );
      }

      return transaction.category.findUniqueOrThrow({
        include: {
          _count: {
            select: {
              products: true
            }
          },
          translations: true
        },
        where: {
          id: updated.id
        }
      });
    });

    return this.mapAdminCategory(category);
  }

  async updateProduct(id: string, input: CatalogProductUpdateInput): Promise<AdminCatalogProduct> {
    const store = await this.getStoreOrThrow();
    const existingProduct = await this.getProductOrThrow(id, store.id);

    if (input.categoryIds) {
      await this.assertCategoriesBelongToStore(input.categoryIds, store.id);
    }

    const product = await this.prisma.$transaction(async (transaction) => {
      const productUpdateData: Prisma.ProductUpdateInput = {};

      if (input.basePrice !== undefined) {
        productUpdateData.basePrice = input.basePrice;
      }

      if (input.categoryIds !== undefined) {
        productUpdateData.categories = {
          set: input.categoryIds.map((categoryId) => ({ id: categoryId }))
        };
      }

      if (input.compareAtPrice !== undefined) {
        productUpdateData.compareAtPrice = input.compareAtPrice;
      }

      if (input.sku !== undefined) {
        productUpdateData.sku = input.sku;
      }

      if (input.slug !== undefined) {
        productUpdateData.slug = input.slug;
      }

      if (input.status !== undefined) {
        productUpdateData.status = input.status;
      }

      if (input.visibility !== undefined) {
        productUpdateData.visibility = input.visibility;
      }

      const updated = await transaction.product.update({
        data: productUpdateData,
        where: {
          id
        }
      });

      if (input.name || input.description || input.shortDescription) {
        const currentTranslations = await transaction.productTranslation.findMany({
          where: {
            productId: id
          }
        });

        await this.upsertProductTranslations(
          transaction,
          id,
          this.mergeLocalizedText(this.toLocalizedText(currentTranslations, 'name'), input.name),
          this.mergeLocalizedOptionalText(
            this.toLocalizedOptionalText(currentTranslations, 'description'),
            input.description
          ),
          this.mergeLocalizedOptionalText(
            this.toLocalizedOptionalText(currentTranslations, 'shortDescription'),
            input.shortDescription
          )
        );
      }

      await this.upsertDefaultVariant(
        transaction,
        id,
        input.sku ?? updated.sku,
        input.basePrice ?? Number(updated.basePrice),
        input.stockQuantity ?? existingProduct.stockQuantity,
        input.lowStockThreshold ?? existingProduct.lowStockThreshold
      );

      if (input.imageUrl !== undefined) {
        await this.syncPrimaryImage(transaction, id, input.imageUrl);
      }

      return transaction.product.findUniqueOrThrow({
        include: PRODUCT_INCLUDE,
        where: {
          id: updated.id
        }
      });
    });

    return this.mapAdminProduct(product);
  }

  private async assertCategoriesBelongToStore(categoryIds: string[], storeId: string) {
    if (categoryIds.length === 0) {
      return;
    }

    const count = await this.prisma.category.count({
      where: {
        deletedAt: null,
        id: {
          in: categoryIds
        },
        storeId
      }
    });

    if (count !== categoryIds.length) {
      throw new NotFoundException('One or more selected categories were not found in the current store.');
    }
  }

  private async getCategoryOrThrow(id: string, storeId: string) {
    const category = await this.prisma.category.findFirst({
      where: {
        deletedAt: null,
        id,
        storeId
      }
    });

    if (!category) {
      throw new NotFoundException(`Category '${id}' was not found.`);
    }

    return category;
  }

  private async getProductOrThrow(id: string, storeId: string) {
    const product = await this.prisma.product.findFirst({
      include: PRODUCT_INCLUDE,
      where: {
        deletedAt: null,
        id,
        storeId
      }
    });

    if (!product) {
      throw new NotFoundException(`Product '${id}' was not found.`);
    }

    return this.mapAdminProduct(product);
  }

  private async getStoreOrThrow() {
    const store = await this.prisma.store.findUnique({
      where: {
        slug: DEFAULT_STORE_SLUG
      }
    });

    if (!store) {
      throw new NotFoundException('Default store was not found. Run the database seed first.');
    }

    return store;
  }

  private mapAdminCategory(category: CategoryRecord): AdminCatalogCategory {
    return {
      description: this.toLocalizedOptionalText(category.translations, 'description'),
      id: category.id,
      isActive: category.isActive,
      name: this.toLocalizedText(category.translations, 'name'),
      productCount: category._count.products,
      slug: category.slug,
      sortOrder: category.sortOrder
    };
  }

  private mapAdminProduct(product: ProductRecord): AdminCatalogProduct {
    const primaryVariant = product.variants[0];

    return {
      basePrice: Number(product.basePrice),
      categories: product.categories.map((category) => ({
        id: category.id,
        name: this.toLocalizedText(category.translations, 'name')
      })),
      categoryIds: product.categories.map((category) => category.id),
      compareAtPrice: product.compareAtPrice ? Number(product.compareAtPrice) : null,
      createdAt: product.createdAt.toISOString(),
      description: this.toLocalizedOptionalText(product.translations, 'description'),
      id: product.id,
      imageUrl: product.images[0]?.url ?? null,
      lowStockThreshold: primaryVariant?.inventory?.lowStockThreshold ?? 0,
      name: this.toLocalizedText(product.translations, 'name'),
      shortDescription: this.toLocalizedOptionalText(product.translations, 'shortDescription'),
      sku: product.sku,
      slug: product.slug,
      status: product.status,
      stockQuantity: primaryVariant?.inventory?.quantityAvailable ?? 0,
      updatedAt: product.updatedAt.toISOString(),
      visibility: product.visibility
    };
  }

  private mapStorefrontCategory(category: CategoryRecord, locale: AppLocale): StorefrontCategoryCard {
    return {
      id: category.id,
      name: this.resolveLocalizedValue(category.translations, locale, 'name') ?? category.slug,
      productCount: category._count.products,
      slug: category.slug,
      summary: this.resolveLocalizedValue(category.translations, locale, 'description')
    };
  }

  private mapStorefrontProduct(product: ProductRecord, locale: AppLocale): StorefrontProductCard {
    return {
      categoryName: product.categories[0] ? this.resolveLocalizedValue(product.categories[0].translations, locale, 'name') : null,
      compareAtPrice: product.compareAtPrice ? Number(product.compareAtPrice) : null,
      id: product.id,
      imageUrl: product.images[0]?.url ?? null,
      name: this.resolveLocalizedValue(product.translations, locale, 'name') ?? product.slug,
      price: Number(product.basePrice),
      shortDescription: this.resolveLocalizedValue(product.translations, locale, 'shortDescription'),
      sku: product.sku,
      slug: product.slug
    };
  }

  private mapStorefrontProductDetail(product: ProductRecord, locale: AppLocale): StorefrontProductDetail {
    return {
      ...this.mapStorefrontProduct(product, locale),
      categories: product.categories.map((category) => this.mapStorefrontCategory(category, locale)),
      description: this.resolveLocalizedValue(product.translations, locale, 'description'),
      locale
    };
  }

  private mergeLocalizedOptionalText(
    current: LocalizedOptionalText,
    next?: Partial<LocalizedOptionalText>
  ): LocalizedOptionalText {
    return {
      ar: next?.ar ?? current.ar,
      en: next?.en ?? current.en
    };
  }

  private mergeLocalizedText(current: LocalizedText, next?: Partial<LocalizedText>): LocalizedText {
    return {
      ar: next?.ar ?? current.ar,
      en: next?.en ?? current.en
    };
  }

  private resolveLocalizedValue<
    T extends { locale: string } & Partial<Record<'description' | 'name' | 'shortDescription', string | null>>
  >(
    translations: T[],
    locale: AppLocale,
    field: 'description' | 'name' | 'shortDescription'
  ): string | null {
    const preferred = translations.find((translation) => translation.locale === locale);
    const fallback = translations.find((translation) => translation.locale === 'en') ?? translations[0];
    const candidate = preferred ?? fallback;

    if (!candidate) {
      return null;
    }

    const value = candidate[field];
    return typeof value === 'string' ? value : null;
  }

  private toLocalizedOptionalText<
    T extends { locale: string } & Partial<Record<'description' | 'shortDescription', string | null>>
  >(
    translations: T[],
    field: 'description' | 'shortDescription'
  ): LocalizedOptionalText {
    return {
      ar: this.resolveLocalizedValue(translations, 'ar', field),
      en: this.resolveLocalizedValue(translations, 'en', field)
    };
  }

  private toLocalizedText<T extends { locale: string } & Partial<Record<'name', string | null>>>(
    translations: T[],
    field: 'name'
  ): LocalizedText {
    return {
      ar: this.resolveLocalizedValue(translations, 'ar', field) ?? '',
      en: this.resolveLocalizedValue(translations, 'en', field) ?? ''
    };
  }

  private async syncPrimaryImage(transaction: Prisma.TransactionClient, productId: string, imageUrl: string | null) {
    const existing = await transaction.productImage.findFirst({
      orderBy: {
        sortOrder: 'asc'
      },
      where: {
        productId
      }
    });

    if (imageUrl === null) {
      if (existing) {
        await transaction.productImage.delete({
          where: {
            id: existing.id
          }
        });
      }
      return;
    }

    if (imageUrl) {
      if (existing) {
        await transaction.productImage.update({
          data: {
            altText: null,
            sortOrder: 0,
            url: imageUrl
          },
          where: {
            id: existing.id
          }
        });
      } else {
        await transaction.productImage.create({
          data: {
            productId,
            sortOrder: 0,
            url: imageUrl
          }
        });
      }
    }
  }

  private async upsertCategoryTranslations(
    transaction: Prisma.TransactionClient,
    categoryId: string,
    name: LocalizedText,
    description: LocalizedOptionalText
  ) {
    await transaction.categoryTranslation.upsert({
      create: {
        categoryId,
        description: description.en,
        locale: 'en',
        name: name.en
      },
      update: {
        description: description.en,
        name: name.en
      },
      where: {
        categoryId_locale: {
          categoryId,
          locale: 'en'
        }
      }
    });

    await transaction.categoryTranslation.upsert({
      create: {
        categoryId,
        description: description.ar,
        locale: 'ar',
        name: name.ar
      },
      update: {
        description: description.ar,
        name: name.ar
      },
      where: {
        categoryId_locale: {
          categoryId,
          locale: 'ar'
        }
      }
    });
  }

  private async upsertDefaultVariant(
    transaction: Prisma.TransactionClient,
    productId: string,
    productSku: string,
    price: number,
    stockQuantity: number,
    lowStockThreshold: number
  ) {
    const existingVariant = await transaction.productVariant.findFirst({
      include: {
        inventory: true
      },
      orderBy: {
        createdAt: 'asc'
      },
      where: {
        productId
      }
    });

    const variant = existingVariant
      ? await transaction.productVariant.update({
          data: {
            price,
            sku: `${productSku}-DEFAULT`,
            title: 'Default'
          },
          where: {
            id: existingVariant.id
          }
        })
      : await transaction.productVariant.create({
          data: {
            price,
            productId,
            sku: `${productSku}-DEFAULT`,
            title: 'Default'
          }
        });

    await transaction.inventory.upsert({
      create: {
        lowStockThreshold,
        productVariantId: variant.id,
        quantityAvailable: stockQuantity
      },
      update: {
        lowStockThreshold,
        quantityAvailable: stockQuantity
      },
      where: {
        productVariantId: variant.id
      }
    });
  }

  private async upsertProductTranslations(
    transaction: Prisma.TransactionClient,
    productId: string,
    name: LocalizedText,
    description: LocalizedOptionalText,
    shortDescription: LocalizedOptionalText
  ) {
    await transaction.productTranslation.upsert({
      create: {
        description: description.en,
        locale: 'en',
        name: name.en,
        productId,
        shortDescription: shortDescription.en
      },
      update: {
        description: description.en,
        name: name.en,
        shortDescription: shortDescription.en
      },
      where: {
        productId_locale: {
          locale: 'en',
          productId
        }
      }
    });

    await transaction.productTranslation.upsert({
      create: {
        description: description.ar,
        locale: 'ar',
        name: name.ar,
        productId,
        shortDescription: shortDescription.ar
      },
      update: {
        description: description.ar,
        name: name.ar,
        shortDescription: shortDescription.ar
      },
      where: {
        productId_locale: {
          locale: 'ar',
          productId
        }
      }
    });
  }
}
