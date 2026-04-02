import { Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Matches, MaxLength, Min } from 'class-validator';

const fieldTypes = ['text', 'textarea', 'phone', 'email', 'number', 'date', 'dropdown', 'checkbox', 'radio', 'toggle'] as const;

export class UpdateStoreFormFieldDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  helpTextAr?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  helpTextEn?: string;

  @IsOptional()
  @IsString()
  @Matches(/^[a-zA-Z][a-zA-Z0-9]*$/)
  @MaxLength(60)
  key?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  labelAr?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  labelEn?: string;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  placeholderAr?: string;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  placeholderEn?: string;

  @IsBoolean()
  @IsOptional()
  required?: boolean;

  @Type(() => Number)
  @IsInt()
  @IsOptional()
  @Min(0)
  sortOrder?: number;

  @IsIn(fieldTypes)
  @IsOptional()
  type?: (typeof fieldTypes)[number];
}
