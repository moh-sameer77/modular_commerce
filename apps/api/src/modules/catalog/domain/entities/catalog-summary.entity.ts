import type { AppLocale } from '@modular-commerce/types';

export type LocalizedText = {
  ar: string;
  en: string;
};

export type LocalizedOptionalText = {
  ar: string | null;
  en: string | null;
};

export type CatalogSummary = {
  categories: Array<{
    id: string;
    label: string;
    productCount: number;
    slug: string;
  }>;
  market: string;
  productsReady: number;
  storeName: string;
  variantsReady: number;
};

export type AdminCatalogCategory = {
  description: LocalizedOptionalText;
  id: string;
  isActive: boolean;
  name: LocalizedText;
  productCount: number;
  slug: string;
  sortOrder: number;
};

export type AdminCatalogProduct = {
  basePrice: number;
  categories: Array<{
    id: string;
    name: LocalizedText;
  }>;
  categoryIds: string[];
  compareAtPrice: number | null;
  createdAt: string;
  description: LocalizedOptionalText;
  id: string;
  imageUrl: string | null;
  lowStockThreshold: number;
  name: LocalizedText;
  shortDescription: LocalizedOptionalText;
  sku: string;
  slug: string;
  status: 'ARCHIVED' | 'DRAFT' | 'PUBLISHED';
  stockQuantity: number;
  updatedAt: string;
  visibility: 'HIDDEN' | 'PUBLIC';
};

export type CatalogCategoryInput = {
  description: LocalizedOptionalText;
  isActive: boolean;
  name: LocalizedText;
  slug: string;
  sortOrder: number;
};

export type CatalogCategoryUpdateInput = {
  description?: Partial<LocalizedOptionalText>;
  isActive?: boolean;
  name?: Partial<LocalizedText>;
  slug?: string;
  sortOrder?: number;
};

export type CatalogProductInput = {
  basePrice: number;
  categoryIds: string[];
  compareAtPrice: number | null;
  description: LocalizedOptionalText;
  imageUrl: string | null;
  lowStockThreshold: number;
  name: LocalizedText;
  shortDescription: LocalizedOptionalText;
  sku: string;
  slug: string;
  status: 'ARCHIVED' | 'DRAFT' | 'PUBLISHED';
  stockQuantity: number;
  visibility: 'HIDDEN' | 'PUBLIC';
};

export type CatalogProductUpdateInput = {
  basePrice?: number;
  categoryIds?: string[];
  compareAtPrice?: number | null;
  description?: Partial<LocalizedOptionalText>;
  imageUrl?: string | null;
  lowStockThreshold?: number;
  name?: Partial<LocalizedText>;
  shortDescription?: Partial<LocalizedOptionalText>;
  sku?: string;
  slug?: string;
  status?: 'ARCHIVED' | 'DRAFT' | 'PUBLISHED';
  stockQuantity?: number;
  visibility?: 'HIDDEN' | 'PUBLIC';
};

export type StorefrontCategoryCard = {
  id: string;
  name: string;
  productCount: number;
  slug: string;
  summary: string | null;
};

export type StorefrontProductCard = {
  categoryName: string | null;
  compareAtPrice: number | null;
  id: string;
  imageUrl: string | null;
  name: string;
  price: number;
  shortDescription: string | null;
  sku: string;
  slug: string;
};

export type StorefrontProductDetail = StorefrontProductCard & {
  categories: StorefrontCategoryCard[];
  description: string | null;
  locale: AppLocale;
};

export type StorefrontCatalogSnapshot = {
  categories: StorefrontCategoryCard[];
  currencyCode: string;
  featuredProducts: StorefrontProductCard[];
  locale: AppLocale;
  storeName: string;
};
