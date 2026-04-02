import { IsString, MaxLength, MinLength } from 'class-validator';

export class CustomerRegisterDto {
  @IsString()
  @MaxLength(120)
  @MinLength(2)
  fullName!: string;

  @IsString()
  @MaxLength(30)
  @MinLength(9)
  phoneNumber!: string;

  @IsString()
  @MaxLength(128)
  @MinLength(8)
  password!: string;
}
