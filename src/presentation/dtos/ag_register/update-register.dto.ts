/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/swagger';
import { CreateRegisterDto } from './create-register.dto';
import { IsInt, IsNotEmpty, IsNumber, IsString, Matches, Min } from 'class-validator';

export class UpdateRegisterDto extends PartialType(CreateRegisterDto) {
    @IsString()
    @IsNotEmpty()
    reason: string;
    
    @IsString()
    @IsNotEmpty()
    address_dagme: string;

    @IsString()
    @IsNotEmpty()
    date_dagme: Date;

    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, {
        message: 'time_start must be a valid time in the format HH:mm:ss',
    })
    time_start: string;

    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, {
        message: 'time_water must be a valid time in the format HH:mm:ss',
    })
    time_water: string

    @IsString()
    @IsNotEmpty()
    perforation: string;

    @IsString()
    @IsNotEmpty()
    code: string;

    @IsNumber()
    @IsNotEmpty()
    cite: number;
    
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, {
        message: 'time_init must be a valid time in the format HH:mm:ss',
    })
    time_init: string;
    
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/, {
        message: 'time_end must be a valid time in the format HH:mm:ss',
    })
    time_end: string;
    
    @IsInt()
    @Min(1)
    drill_hole: number;
}
