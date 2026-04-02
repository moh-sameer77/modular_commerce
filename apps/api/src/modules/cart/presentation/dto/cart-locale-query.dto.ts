import { IsIn, IsOptional, IsUUID } from 'class-validator';

export class CartLocaleQueryDto {
  @IsUUID('4')
  @IsOptional()
  cartId?: string;

  @IsIn(['en', 'ar'])
  @IsOptional()
  locale?: 'ar' | 'en';
}
