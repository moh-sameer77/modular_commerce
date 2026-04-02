import { Body, Controller, Get, Inject, Param, ParseUUIDPipe, Patch, UseGuards } from '@nestjs/common';
import { IsIn } from 'class-validator';

import { RequirePermissions } from '@/modules/auth/domain/decorators/require-permissions.decorator';
import { AdminAuthGuard } from '@/modules/auth/presentation/guards/admin-auth.guard';
import { PermissionsGuard } from '@/modules/auth/presentation/guards/permissions.guard';
import { OrdersService } from '@/modules/orders/application/orders.service';

class UpdateOrderStatusDto {
  @IsIn(['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'])
  status!: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
}

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(OrdersService)
    private readonly ordersService: OrdersService
  ) {}

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('orders.manage')
  @Get()
  list() {
    return this.ordersService.list();
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('orders.manage')
  @Get('lookup/:orderNumber')
  getByNumber(@Param('orderNumber') orderNumber: string) {
    return this.ordersService.getByNumber(orderNumber);
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('orders.manage')
  @Get(':id')
  getById(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.getById(id);
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('orders.manage')
  @Patch(':id/status')
  updateStatus(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.ordersService.updateStatus(id, dto.status);
  }
}
