import { Inject, Injectable } from '@nestjs/common';

import type {
  CatalogCategoryInput,
  CatalogCategoryUpdateInput,
  CatalogProductInput,
  CatalogProductUpdateInput
} from '@/modules/catalog/domain/entities/catalog-summary.entity';
import { CATALOG_REPOSITORY, type CatalogRepository } from '@/modules/catalog/domain/repositories/catalog.repository';

@Injectable()
export class CatalogAdminService {
  constructor(
    @Inject(CATALOG_REPOSITORY)
    private readonly catalogRepository: CatalogRepository
  ) {}

  createCategory(input: CatalogCategoryInput) {
    return this.catalogRepository.createCategory(input);
  }

  createProduct(input: CatalogProductInput) {
    return this.catalogRepository.createProduct(input);
  }

  getSummary() {
    return this.catalogRepository.getSummary();
  }

  listCategories() {
    return this.catalogRepository.listCategories();
  }

  listProducts() {
    return this.catalogRepository.listProducts();
  }

  updateCategory(id: string, input: CatalogCategoryUpdateInput) {
    return this.catalogRepository.updateCategory(id, input);
  }

  updateProduct(id: string, input: CatalogProductUpdateInput) {
    return this.catalogRepository.updateProduct(id, input);
  }
}
