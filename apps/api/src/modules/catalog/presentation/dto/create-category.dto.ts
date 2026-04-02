import { Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, IsString, Matches, MaxLength, Min } from 'class-validator';

export class CreateCategoryDto {
  @IsOptional()
  @IsString()
  @MaxLength(320)
  descriptionAr?: string;

  @IsOptional()
  @IsString()
  @MaxLength(320)
  descriptionEn?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @IsString()
  @MaxLength(120)
  nameAr!: string;

  @IsString()
  @MaxLength(120)
  nameEn!: string;

  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  @MaxLength(120)
  @IsString()
  slug!: string;

  @Type(() => Number)
  @IsInt()
  @IsOptional()
  @Min(0)
  sortOrder?: number;
}
