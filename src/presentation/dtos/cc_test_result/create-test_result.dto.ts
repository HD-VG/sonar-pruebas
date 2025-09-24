/* eslint-disable prettier/prettier */
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateTestResultDto {
  @IsNotEmpty()
  @IsString()
  parameter: string;

  @IsNotEmpty()
  @IsNumber()
  value_a: number;

  @IsNotEmpty()
  @IsNumber()
  value_b: number;

  @IsOptional()
  @IsBoolean()
  used_formula?: boolean;

  @IsOptional()
  @IsNumber()
  configuration_id?: number;

  @IsNotEmpty()
  @IsString()
  configuration_limit_id?: string;

  @IsNumber()
  sampling_id: number;

}
