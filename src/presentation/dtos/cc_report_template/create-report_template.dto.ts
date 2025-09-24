/* eslint-disable prettier/prettier */
import { IsArray, IsBoolean, IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class CreateReportTemplateDto {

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
