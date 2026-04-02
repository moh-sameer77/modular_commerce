import { IsString, MaxLength, MinLength } from 'class-validator';

export class CustomerOtpRequestDto {
  @IsString()
  @MaxLength(30)
  @MinLength(9)
  phoneNumber!: string;
}
