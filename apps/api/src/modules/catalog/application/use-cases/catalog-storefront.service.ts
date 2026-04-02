import { Inject, Injectable } from '@nestjs/common';

import type { AppLocale } from '@modular-commerce/types';

import { CATALOG_REPOSITORY, type CatalogRepository } from '@/modules/catalog/domain/repositories/catalog.repository';

@Injectable()
export class CatalogStorefrontService {
  constructor(
    @Inject(CATALOG_REPOSITORY)
    private readonly catalogRepository: CatalogRepository
  ) {}

  getSnapshot(locale: AppLocale) {
    return this.catalogRepository.getStorefrontCatalog(locale);
  }

  getProductBySlug(slug: string, locale: AppLocale) {
    return this.catalogRepository.getStorefrontProductBySlug(slug, locale);
  }

  listProducts(locale: AppLocale) {
    return this.catalogRepository.listStorefrontProducts(locale);
  }
}
