/* eslint-disable prettier/prettier */
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class CreateConfigurationCalculationDto {
    @IsString()
    @IsNotEmpty()
    formula: string;

    @IsString()
    @IsNotEmpty()
    instrument_used: string;

    @IsBoolean()
    @IsNotEmpty()
    approved_by_apps: boolean;

    @IsBoolean()
    @IsNotEmpty()
    status_configuration: boolean;
}
