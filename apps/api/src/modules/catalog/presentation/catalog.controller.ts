import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards
} from '@nestjs/common';

import type {
  CatalogCategoryInput,
  CatalogCategoryUpdateInput,
  CatalogProductInput,
  CatalogProductUpdateInput
} from '@/modules/catalog/domain/entities/catalog-summary.entity';
import { CatalogAdminService } from '@/modules/catalog/application/use-cases/catalog-admin.service';
import { CatalogStorefrontService } from '@/modules/catalog/application/use-cases/catalog-storefront.service';
import { RequirePermissions } from '@/modules/auth/domain/decorators/require-permissions.decorator';
import { AdminAuthGuard } from '@/modules/auth/presentation/guards/admin-auth.guard';
import { PermissionsGuard } from '@/modules/auth/presentation/guards/permissions.guard';
import { CatalogLocaleQueryDto } from '@/modules/catalog/presentation/dto/catalog-locale-query.dto';
import { CreateCategoryDto } from '@/modules/catalog/presentation/dto/create-category.dto';
import { CreateProductDto } from '@/modules/catalog/presentation/dto/create-product.dto';
import { UpdateCategoryDto } from '@/modules/catalog/presentation/dto/update-category.dto';
import { UpdateProductDto } from '@/modules/catalog/presentation/dto/update-product.dto';

@Controller('catalog')
export class CatalogController {
  constructor(
    @Inject(CatalogAdminService)
    private readonly catalogAdminService: CatalogAdminService,
    @Inject(CatalogStorefrontService)
    private readonly catalogStorefrontService: CatalogStorefrontService
  ) {}

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('catalog.manage')
  @Get('summary')
  getSummary() {
    return this.catalogAdminService.getSummary();
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('catalog.manage')
  @Get('categories')
  listCategories() {
    return this.catalogAdminService.listCategories();
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('catalog.manage')
  @Post('categories')
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.catalogAdminService.createCategory(this.toCategoryInput(dto));
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('catalog.manage')
  @Patch('categories/:id')
  updateCategory(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateCategoryDto) {
    return this.catalogAdminService.updateCategory(id, this.toCategoryUpdateInput(dto));
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('catalog.manage')
  @Get('products')
  listProducts() {
    return this.catalogAdminService.listProducts();
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('catalog.manage')
  @Post('products')
  createProduct(@Body() dto: CreateProductDto) {
    return this.catalogAdminService.createProduct(this.toProductInput(dto));
  }

  @UseGuards(AdminAuthGuard, PermissionsGuard)
  @RequirePermissions('catalog.manage')
  @Patch('products/:id')
  updateProduct(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateProductDto) {
    return this.catalogAdminService.updateProduct(id, this.toProductUpdateInput(dto));
  }

  @Get('storefront')
  getStorefrontSnapshot(@Query() query: CatalogLocaleQueryDto) {
    return this.catalogStorefrontService.getSnapshot(query.locale ?? 'en');
  }

  @Get('storefront/products')
  listStorefrontProducts(@Query() query: CatalogLocaleQueryDto) {
    return this.catalogStorefrontService.listProducts(query.locale ?? 'en');
  }

  @Get('storefront/products/:slug')
  getStorefrontProduct(@Param('slug') slug: string, @Query() query: CatalogLocaleQueryDto) {
    return this.catalogStorefrontService.getProductBySlug(slug, query.locale ?? 'en');
  }

  private toCategoryInput(dto: CreateCategoryDto): CatalogCategoryInput {
    return {
      description: {
        ar: dto.descriptionAr ?? null,
        en: dto.descriptionEn ?? null
      },
      isActive: dto.isActive ?? true,
      name: {
        ar: dto.nameAr,
        en: dto.nameEn
      },
      slug: dto.slug,
      sortOrder: dto.sortOrder ?? 0
    };
  }

  private toCategoryUpdateInput(dto: UpdateCategoryDto): CatalogCategoryUpdateInput {
    const input: CatalogCategoryUpdateInput = {};

    if (dto.descriptionAr !== undefined || dto.descriptionEn !== undefined) {
      input.description = {};
      if (dto.descriptionAr !== undefined) {
        input.description.ar = dto.descriptionAr;
      }
      if (dto.descriptionEn !== undefined) {
        input.description.en = dto.descriptionEn;
      }
    }

    if (dto.isActive !== undefined) {
      input.isActive = dto.isActive;
    }

    if (dto.nameAr !== undefined || dto.nameEn !== undefined) {
      input.name = {};
      if (dto.nameAr !== undefined) {
        input.name.ar = dto.nameAr;
      }
      if (dto.nameEn !== undefined) {
        input.name.en = dto.nameEn;
      }
    }

    if (dto.slug !== undefined) {
      input.slug = dto.slug;
    }

    if (dto.sortOrder !== undefined) {
      input.sortOrder = dto.sortOrder;
    }

    return input;
  }

  private toProductInput(dto: CreateProductDto): CatalogProductInput {
    return {
      basePrice: dto.basePrice,
      categoryIds: dto.categoryIds,
      compareAtPrice: dto.compareAtPrice ?? null,
      description: {
        ar: dto.descriptionAr ?? null,
        en: dto.descriptionEn ?? null
      },
      imageUrl: dto.imageUrl ?? null,
      lowStockThreshold: dto.lowStockThreshold ?? 0,
      name: {
        ar: dto.nameAr,
        en: dto.nameEn
      },
      shortDescription: {
        ar: dto.shortDescriptionAr ?? null,
        en: dto.shortDescriptionEn ?? null
      },
      sku: dto.sku,
      slug: dto.slug,
      status: dto.status ?? 'DRAFT',
      stockQuantity: dto.stockQuantity ?? 0,
      visibility: dto.visibility ?? 'PUBLIC'
    };
  }

  private toProductUpdateInput(dto: UpdateProductDto): CatalogProductUpdateInput {
    const input: CatalogProductUpdateInput = {};

    if (dto.basePrice !== undefined) {
      input.basePrice = dto.basePrice;
    }

    if (dto.categoryIds !== undefined) {
      input.categoryIds = dto.categoryIds;
    }

    if (dto.compareAtPrice !== undefined) {
      input.compareAtPrice = dto.compareAtPrice;
    }

    if (dto.descriptionAr !== undefined || dto.descriptionEn !== undefined) {
      input.description = {};
      if (dto.descriptionAr !== undefined) {
        input.description.ar = dto.descriptionAr;
      }
      if (dto.descriptionEn !== undefined) {
        input.description.en = dto.descriptionEn;
      }
    }

    if (dto.imageUrl !== undefined) {
      input.imageUrl = dto.imageUrl;
    }

    if (dto.lowStockThreshold !== undefined) {
      input.lowStockThreshold = dto.lowStockThreshold;
    }

    if (dto.nameAr !== undefined || dto.nameEn !== undefined) {
      input.name = {};
      if (dto.nameAr !== undefined) {
        input.name.ar = dto.nameAr;
      }
      if (dto.nameEn !== undefined) {
        input.name.en = dto.nameEn;
      }
    }

    if (dto.shortDescriptionAr !== undefined || dto.shortDescriptionEn !== undefined) {
      input.shortDescription = {};
      if (dto.shortDescriptionAr !== undefined) {
        input.shortDescription.ar = dto.shortDescriptionAr;
      }
      if (dto.shortDescriptionEn !== undefined) {
        input.shortDescription.en = dto.shortDescriptionEn;
      }
    }

    if (dto.sku !== undefined) {
      input.sku = dto.sku;
    }

    if (dto.slug !== undefined) {
      input.slug = dto.slug;
    }

    if (dto.status !== undefined) {
      input.status = dto.status;
    }

    if (dto.stockQuantity !== undefined) {
      input.stockQuantity = dto.stockQuantity;
    }

    if (dto.visibility !== undefined) {
      input.visibility = dto.visibility;
    }

    return input;
  }
}
