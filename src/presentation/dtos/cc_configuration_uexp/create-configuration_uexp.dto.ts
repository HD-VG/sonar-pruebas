/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateConfigurationUexpDto {
  @IsNumber()
  @IsNotEmpty()
  min_value: number;

  @IsNumber()
  @IsNotEmpty()
  max_value: number;

  @IsNumber()
  @IsNotEmpty()
  ld: number;

  @IsString()
  @IsNotEmpty()
  formula: string;

  @IsNotEmpty()
  @IsNumber()
  cty_id: number;
}
