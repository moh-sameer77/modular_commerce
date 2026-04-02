import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsUUID, Min } from 'class-validator';

export class UpdateCartItemDto {
  @IsUUID('4')
  @IsOptional()
  cartId?: string;

  @IsIn(['en', 'ar'])
  @IsOptional()
  locale?: 'ar' | 'en';

  @Type(() => Number)
  @IsInt()
  @Min(0)
  quantity!: number;
}
