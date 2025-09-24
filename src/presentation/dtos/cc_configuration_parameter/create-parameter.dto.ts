/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateParameterDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  unit: string;

  @IsNotEmpty()
  @IsString()
  test_method: string;

  @IsNotEmpty()
  @IsString()
  test_code: string;
}
