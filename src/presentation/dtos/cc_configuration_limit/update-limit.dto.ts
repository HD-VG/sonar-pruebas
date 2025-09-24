/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/swagger';
import { CreateLimitDto } from './create-limit.dto';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class UpdateLimitDto extends PartialType(CreateLimitDto) {
  @IsNumber()
  @IsNotEmpty()
  id: number;

  @IsNotEmpty()
  @IsNumber()
  min_value: number;

  @IsNotEmpty()
  @IsNumber()
  max_value: number;

  @IsNotEmpty()
  @IsNumber()
  absolute_value: number;

  @IsNotEmpty()
  @IsString()
  conditional_value: string;

  @IsNotEmpty()
  @IsString()
  special_condition: string;

  @IsNotEmpty()
  @IsNumber()
  standardId: number;

  @IsNotEmpty()
  @IsNumber()
  parameterId: number;
}
