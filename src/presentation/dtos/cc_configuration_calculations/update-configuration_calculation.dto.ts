/* eslint-disable prettier/prettier */
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { PartialType } from '@nestjs/swagger';
import { CreateConfigurationCalculationDto } from './create-configuration_calculation.dto';

export class UpdateConfigurationCalculationDto extends PartialType(
    CreateConfigurationCalculationDto,
) {
    @IsNumber()
    @IsNotEmpty()
    id: string;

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
