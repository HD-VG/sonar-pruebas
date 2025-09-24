/* eslint-disable prettier/prettier */
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateChainOfCustodyDto {
  @IsNotEmpty()
  @IsBoolean()
  laboratoryMB: boolean;

  @IsNotEmpty()
  @IsBoolean()
  laboratoryFQ: boolean;

  @IsNotEmpty()
  @IsString()
  code_thermohygrometer: string;

  @IsNotEmpty()
  @IsString()
  code_thermometer_m_m: string;

  @IsNotEmpty()
  @IsString()
  code_thermometer: string;

  @IsNotEmpty()
  @IsString()
  code_colorimeter: string;

  @IsNotEmpty()
  @IsString()
  initial_conservative: string;

  @IsNotEmpty()
  @IsNumber()
  configurationVersion: number;
}
