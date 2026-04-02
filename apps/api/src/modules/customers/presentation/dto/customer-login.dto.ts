import { IsString, MaxLength, MinLength } from 'class-validator';

export class CustomerLoginDto {
  @IsString()
  @MaxLength(30)
  @MinLength(9)
  phoneNumber!: string;

  @IsString()
  @MaxLength(128)
  @MinLength(8)
  password!: string;
}
