import { Global, Module } from '@nestjs/common';

import { CustomerAuthService } from '@/modules/customers/application/customer-auth.service';
import { CustomersService } from '@/modules/customers/application/customers.service';
import { CustomersController } from '@/modules/customers/presentation/customers.controller';
import { CustomerAuthGuard } from '@/modules/customers/presentation/guards/customer-auth.guard';

@Global()
@Module({
  controllers: [CustomersController],
  exports: [CustomerAuthService, CustomerAuthGuard, CustomersService],
  providers: [CustomerAuthService, CustomerAuthGuard, CustomersService]
})
export class CustomersModule {}
