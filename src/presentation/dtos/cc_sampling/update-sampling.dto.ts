/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/swagger';
import { CreateSamplingDto } from './create-sampling.dto';
import { IsBoolean, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { Technique } from 'src/domain/cc_sampling/enum/technique.enum';

export class UpdateSamplingDto extends PartialType(CreateSamplingDto) {
    @IsNotEmpty()
    @IsNumber()
    id: number;

    @IsNotEmpty()
    @IsString()
    sample_code: string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsString()
    source_of_supply: string;

    @IsNotEmpty()
    @IsNumber()
    quantity: number;

    @IsNotEmpty()
    @IsString()
    sample_location: string;

    @IsNotEmpty()
    @IsString()
    sample_point: string;

    @IsNotEmpty()
    @IsString()
    coordinatesX: string;

    @IsNotEmpty()
    @IsString()
    coordinatesY: string;

    @IsNotEmpty()
    @IsEnum(Technique)
    sampling_technique: Technique;

    @IsNotEmpty()
    @IsString()
    sampling_technique_m: string;

    @IsBoolean()
    @IsNotEmpty()
    status_ph: boolean;

    @IsBoolean()
    @IsNotEmpty()
    status_clr: boolean;

    @IsNotEmpty()
    @IsNumber()
    ci_res_a: number;

    @IsNotEmpty()
    @IsNumber()
    ci_res_b: number;

    @IsNotEmpty()
    @IsNumber()
    cond_amb_t: number;

    @IsNotEmpty()
    @IsNumber()
    cond_amb_h: number;

    @IsNotEmpty()
    @IsDateString()
    sampling_day: Date;

    @IsNotEmpty()
    @IsString()
    sampling_time: string;
}
