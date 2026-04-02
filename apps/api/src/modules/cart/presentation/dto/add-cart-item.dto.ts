import { Type } from 'class-transformer';
import { IsIn, IsOptional, IsUUID, Min } from 'class-validator';
import { IsInt } from 'class-validator';

export class AddCartItemDto {
  @IsUUID('4')
  @IsOptional()
  cartId?: string;

  @IsIn(['en', 'ar'])
  @IsOptional()
  locale?: 'ar' | 'en';

  @IsUUID('4')
  productId!: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  quantity!: number;
}
