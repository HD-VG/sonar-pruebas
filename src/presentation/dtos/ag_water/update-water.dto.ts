/* eslint-disable prettier/prettier */
import { IsOptional, IsNumber, IsString } from 'class-validator';

export class UpdateWaterDto {
    @IsNumber()
    @IsOptional()
    id: number;

    @IsOptional()
    @IsString()
    name: string;

    @IsNumber()
    @IsOptional()
    basic_coste: number;

    @IsNumber()
    @IsOptional()
    height: number;

    @IsNumber()
    @IsOptional()
    cohefficient_discharge: number;
}
