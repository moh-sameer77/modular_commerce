import { IsIn, IsOptional } from 'class-validator';

export class CatalogLocaleQueryDto {
  @IsIn(['en', 'ar'])
  @IsOptional()
  locale?: 'ar' | 'en';
}
