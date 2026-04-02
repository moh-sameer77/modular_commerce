import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateCustomerAddressDto {
  @IsString()
  @MaxLength(240)
  @MinLength(4)
  addressLine!: string;

  @IsString()
  @MaxLength(120)
  @MinLength(2)
  city!: string;

  @IsString()
  @MaxLength(120)
  @MinLength(2)
  fullName!: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  label?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  landmark?: string;

  @IsString()
  @MaxLength(30)
  @MinLength(9)
  phoneNumber!: string;
}
