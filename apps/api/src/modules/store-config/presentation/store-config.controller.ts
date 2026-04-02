import { BadRequestException, Body, Controller, Delete, Get, Inject, Param, ParseUUIDPipe, Patch, Post, UseGuards } from '@nestjs/common';

import { RequirePermissions } from '@/modules/auth/domain/decorators/require-permissions.decorator';
import { AdminAuthGuard } from '@/modules/auth/presentation/guards/admin-auth.guard';
import { PermissionsGuard } from '@/modules/auth/presentation/guards/permissions.guard';
import { StoreConfigService } from '@/modules/store-config/application/store-config.service';
import { CreateStoreFormFieldDto } from '@/modules/store-config/presentation/dto/create-store-form-field.dto';
import { UpdateStoreConfigDto } from '@/modules/store-config/presentation/dto/update-store-config.dto';
import { UpdateStoreFormFieldDto } from '@/modules/store-config/presentation/dto/update-store-form-field.dto';
import type {
  CreateStoreFormFieldInput,
  UpdateCheckoutFieldInput
} from '@/modules/store-config/domain/entities/store-configuration.entity';
import type { FormTarget } from '@modular-commerce/types';

const formTargets: FormTarget[] = ['CHECKOUT', 'REGISTRATION', 'ADDRESS'];

@Controller('store/config')
export class StoreConfigController {
  constructor(
    @Inject(StoreConfigService)
    private readonly storeConfigService: StoreConfigService
  ) {}

  @Get()
  getCurrent() {
    return this.storeConfigService.getCurrent();
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('settings.manage')
  @Patch()
  updateCurrent(@Body() dto: UpdateStoreConfigDto) {
    return this.storeConfigService.updateCurrent(dto);
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('settings.manage')
  @Get('forms')
  listForms() {
    return this.storeConfigService.listForms();
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('settings.manage')
  @Get('checkout-fields')
  listCheckoutFields() {
    return this.storeConfigService.listCheckoutFields();
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('settings.manage')
  @Post('forms/:target/fields')
  createFormField(@Param('target') target: string, @Body() dto: CreateStoreFormFieldDto) {
    return this.storeConfigService.createFormField(this.parseFormTarget(target), this.toCreateFormFieldInput(dto));
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('settings.manage')
  @Patch('forms/fields/:fieldId')
  updateFormField(@Param('fieldId', ParseUUIDPipe) fieldId: string, @Body() dto: UpdateStoreFormFieldDto) {
    return this.storeConfigService.updateCheckoutField(fieldId, this.toUpdateFormFieldInput(dto));
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('settings.manage')
  @Delete('forms/fields/:fieldId')
  async deleteFormField(@Param('fieldId', ParseUUIDPipe) fieldId: string) {
    await this.storeConfigService.deleteFormField(fieldId);

    return { success: true as const };
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('settings.manage')
  @Patch('checkout-fields/:fieldId')
  updateCheckoutField(@Param('fieldId', ParseUUIDPipe) fieldId: string, @Body() dto: UpdateStoreFormFieldDto) {
    return this.storeConfigService.updateCheckoutField(fieldId, this.toUpdateFormFieldInput(dto));
  }

  private parseFormTarget(target: string): FormTarget {
    const normalized = target.toUpperCase();
    if (formTargets.includes(normalized as FormTarget)) {
      return normalized as FormTarget;
    }

    throw new BadRequestException(`Unsupported form target '${target}'.`);
  }

  private toCreateFormFieldInput(dto: CreateStoreFormFieldDto): CreateStoreFormFieldInput {
    return {
      ...this.toSharedFormFieldInput(dto),
      key: dto.key,
      type: dto.type
    };
  }

  private toUpdateFormFieldInput(dto: UpdateStoreFormFieldDto): UpdateCheckoutFieldInput {
    return this.toSharedFormFieldInput(dto);
  }

  private toSharedFormFieldInput(dto: CreateStoreFormFieldDto | UpdateStoreFormFieldDto) {
    const input: UpdateCheckoutFieldInput = {};

    if (dto.labelAr !== undefined || dto.labelEn !== undefined) {
      input.label = {
        ...(dto.labelAr !== undefined ? { ar: dto.labelAr } : {}),
        ...(dto.labelEn !== undefined ? { en: dto.labelEn } : {})
      };
    }

    if (dto.placeholderAr !== undefined || dto.placeholderEn !== undefined) {
      input.placeholder = {
        ...(dto.placeholderAr !== undefined ? { ar: dto.placeholderAr } : {}),
        ...(dto.placeholderEn !== undefined ? { en: dto.placeholderEn } : {})
      };
    }

    if (dto.helpTextAr !== undefined || dto.helpTextEn !== undefined) {
      input.helpText = {
        ...(dto.helpTextAr !== undefined ? { ar: dto.helpTextAr } : {}),
        ...(dto.helpTextEn !== undefined ? { en: dto.helpTextEn } : {})
      };
    }

    if ('key' in dto && dto.key !== undefined) {
      input.key = dto.key;
    }

    if (dto.required !== undefined) {
      input.required = dto.required;
    }

    if (dto.sortOrder !== undefined) {
      input.sortOrder = dto.sortOrder;
    }

    if (dto.type !== undefined) {
      input.type = dto.type;
    }

    return input;
  }
}
