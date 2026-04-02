import { Module } from '@nestjs/common';

import { CatalogAdminService } from '@/modules/catalog/application/use-cases/catalog-admin.service';
import { CatalogStorefrontService } from '@/modules/catalog/application/use-cases/catalog-storefront.service';
import { CATALOG_REPOSITORY } from '@/modules/catalog/domain/repositories/catalog.repository';
import { PrismaCatalogRepository } from '@/modules/catalog/infrastructure/repositories/prisma-catalog.repository';
import { CatalogController } from '@/modules/catalog/presentation/catalog.controller';

@Module({
  controllers: [CatalogController],
  providers: [
    CatalogAdminService,
    CatalogStorefrontService,
    {
      provide: CATALOG_REPOSITORY,
      useClass: PrismaCatalogRepository
    }
  ]
})
export class CatalogModule {}
