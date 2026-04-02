import { Type } from 'class-transformer';
import { ArrayUnique, IsArray, IsBoolean, IsIn, IsNumber, IsObject, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class UpdateStoreConfigDto {
  @IsObject()
  @IsOptional()
  branding?: Record<string, unknown>;

  @IsObject()
  @IsOptional()
  content?: Record<string, unknown>;

  @IsBoolean()
  @IsOptional()
  customerOtpEnabled?: boolean;

  @ArrayUnique()
  @IsArray()
  @IsIn(['cod', 'meps'], { each: true })
  @IsOptional()
  paymentMethods?: Array<'cod' | 'meps'>;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  @Min(0)
  shippingFee?: number;

  @Type(() => Number)
  @IsNumber()
  @IsOptional()
  @Min(0)
  taxRate?: number;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  storeName?: string;

  @IsObject()
  @IsOptional()
  theme?: Record<string, unknown>;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  themeName?: string;
}
