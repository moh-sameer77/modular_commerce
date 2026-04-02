import { IsIn, IsOptional, IsString, IsUUID, MaxLength, MinLength } from 'class-validator';

export class SubmitCheckoutDto {
  @IsString()
  @MaxLength(240)
  @MinLength(6)
  addressLine!: string;

  @IsUUID('4')
  cartId!: string;

  @IsString()
  @MaxLength(120)
  @MinLength(2)
  city!: string;

  @IsString()
  @MaxLength(120)
  @MinLength(2)
  fullName!: string;

  @IsIn(['en', 'ar'])
  locale!: 'ar' | 'en';

  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;

  @IsIn(['cod', 'meps'])
  paymentMethod!: 'cod' | 'meps';

  @IsString()
  @MaxLength(30)
  @MinLength(9)
  phone!: string;
}
