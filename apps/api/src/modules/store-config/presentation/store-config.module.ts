import { Module } from '@nestjs/common';

import { StoreConfigService } from '@/modules/store-config/application/store-config.service';
import { STORE_CONFIGURATION_REPOSITORY } from '@/modules/store-config/domain/repositories/store-configuration.repository';
import { PrismaStoreConfigurationRepository } from '@/modules/store-config/infrastructure/repositories/prisma-store-configuration.repository';
import { StoreConfigController } from '@/modules/store-config/presentation/store-config.controller';

@Module({
  controllers: [StoreConfigController],
  providers: [
    StoreConfigService,
    {
      provide: STORE_CONFIGURATION_REPOSITORY,
      useClass: PrismaStoreConfigurationRepository
    }
  ]
})
export class StoreConfigModule {}
