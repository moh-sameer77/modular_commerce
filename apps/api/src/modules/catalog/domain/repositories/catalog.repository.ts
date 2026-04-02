import type { AppLocale } from '@modular-commerce/types';

import type {
  AdminCatalogCategory,
  AdminCatalogProduct,
  CatalogCategoryInput,
  CatalogCategoryUpdateInput,
  CatalogProductInput,
  CatalogProductUpdateInput,
  CatalogSummary,
  StorefrontCatalogSnapshot,
  StorefrontProductCard,
  StorefrontProductDetail
} from '@/modules/catalog/domain/entities/catalog-summary.entity';

export const CATALOG_REPOSITORY = Symbol('CATALOG_REPOSITORY');

export interface CatalogRepository {
  createCategory(input: CatalogCategoryInput): Promise<AdminCatalogCategory>;
  createProduct(input: CatalogProductInput): Promise<AdminCatalogProduct>;
  getSummary(): Promise<CatalogSummary>;
  getStorefrontCatalog(locale: AppLocale): Promise<StorefrontCatalogSnapshot>;
  getStorefrontProductBySlug(slug: string, locale: AppLocale): Promise<StorefrontProductDetail>;
  listCategories(): Promise<AdminCatalogCategory[]>;
  listProducts(): Promise<AdminCatalogProduct[]>;
  listStorefrontProducts(locale: AppLocale): Promise<StorefrontProductCard[]>;
  updateCategory(id: string, input: CatalogCategoryUpdateInput): Promise<AdminCatalogCategory>;
  updateProduct(id: string, input: CatalogProductUpdateInput): Promise<AdminCatalogProduct>;
}
