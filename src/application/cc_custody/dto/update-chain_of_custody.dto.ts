/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/swagger';
import { CreateChainOfCustodyDto } from './create-chain_of_custody.dto';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateChainOfCustodyDto extends PartialType(
    CreateChainOfCustodyDto,
) {
    @IsNotEmpty()
    @IsNumber()
    id: number;

    @IsOptional()
    code_custody: string;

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
}
