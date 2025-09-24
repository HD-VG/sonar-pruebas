/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateLimitDto {
  @IsOptional()
  @IsNumber()
  min_value: number | null;

  @IsOptional()
  @IsNumber()
  max_value: number | null;

  @IsOptional()
  @IsNumber()
  absolute_value: number | null;

  @IsOptional()
  @IsString()
  conditional_value: string | null;

  @IsOptional()
  @IsString()
  special_condition: string | null;

  @IsNotEmpty()
  @IsNumber()
  standardId: number;

  @IsNotEmpty()
  @IsNumber()
  parameterId: number;
}
