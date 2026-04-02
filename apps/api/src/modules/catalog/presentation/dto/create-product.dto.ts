import { Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  Min
} from 'class-validator';

export class CreateProductDto {
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  basePrice!: number;

  @ArrayUnique()
  @IsArray()
  @IsUUID('4', { each: true })
  categoryIds!: string[];

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  @Min(0)
  compareAtPrice?: number;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  descriptionAr?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  descriptionEn?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2048)
  imageUrl?: string;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  @Min(0)
  lowStockThreshold?: number;

  @IsString()
  @MaxLength(120)
  nameAr!: string;

  @IsString()
  @MaxLength(120)
  nameEn!: string;

  @IsOptional()
  @IsString()
  @MaxLength(240)
  shortDescriptionAr?: string;

  @IsOptional()
  @IsString()
  @MaxLength(240)
  shortDescriptionEn?: string;

  @Matches(/^[A-Z0-9-]+$/)
  @MaxLength(120)
  @IsString()
  sku!: string;

  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  @MaxLength(120)
  @IsString()
  slug!: string;

  @IsIn(['ARCHIVED', 'DRAFT', 'PUBLISHED'])
  @IsOptional()
  status?: 'ARCHIVED' | 'DRAFT' | 'PUBLISHED';

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  @Min(0)
  stockQuantity?: number;

  @IsIn(['HIDDEN', 'PUBLIC'])
  @IsOptional()
  visibility?: 'HIDDEN' | 'PUBLIC';
}
