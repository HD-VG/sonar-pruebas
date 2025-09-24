/* eslint-disable prettier/prettier */
import { IsArray, IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { PartialType } from '@nestjs/swagger';
import { CreateReportTemplateDto } from './create-report_template.dto';

export class UpdateReportTemplateDto extends PartialType(
  CreateReportTemplateDto,
) {
  @IsNotEmpty()
  @IsNumber()
  id: number;

  @IsNotEmpty()
  @IsString()
  code_custody: string;

  @IsString()
  @IsNotEmpty()
  @IsEnum(['agua_cruda', 'agua_potable', 'agua_residual', 'lodos'])
  type_code: string;

  @IsString()
  code_report: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty()
  expected_parameters: string[];

  @IsBoolean()
  status_report: boolean;
}
