/* eslint-disable prettier/prettier */
import { IsEnum, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString } from "class-validator";
import { TestType } from 'src/domain/cc_report_instance/enum/test_type'
import { WaterTypeCode } from 'src/domain/cc_report_instance/enum/water_code'
export class CreateReportInstanceDto {

  @IsNumber()
  @IsNotEmpty()
  chainOfCustody: number;

  @IsString()
  @IsNotEmpty()
  @IsEnum(TestType)
  test_type: string;

  @IsString()
  @IsNotEmpty()
  @IsEnum(WaterTypeCode)
  water_code: string;

  @IsString()
  @IsOptional()
  code_custody?: string;

  @IsString()
  @IsOptional()
  report_code?: string;

  @IsNumber()
  @IsOptional()
  report_year?: number;

  @IsOptional()
  @IsObject()
  summary?: object;

  @IsString()
  @IsOptional()
  status_report?: string;

}
