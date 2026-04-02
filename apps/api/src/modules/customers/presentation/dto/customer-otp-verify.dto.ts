import { IsString, MaxLength, MinLength } from 'class-validator';

export class CustomerOtpVerifyDto {
  @IsString()
  @MaxLength(6)
  @MinLength(6)
  code!: string;

  @IsString()
  @MaxLength(30)
  @MinLength(9)
  phoneNumber!: string;
}
