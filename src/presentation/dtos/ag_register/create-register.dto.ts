/* eslint-disable prettier/prettier */
import { IsInt, IsNotEmpty, IsOptional, IsString, IsArray, ValidateNested, Min, Matches, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateRegisterDto {
    @IsInt()
    @IsNotEmpty()
    reporter: number;

    @IsInt()
    @IsNotEmpty()
    reported: number;
    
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

    @IsInt()
    @IsOptional()
    user_id?: number;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ConfigurationTypeMachine)
    configurationTypeMachines: ConfigurationTypeMachine[];

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ConfigurationTypeDagme)
    configurationTypeDagmes: ConfigurationTypeDagme[];

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ConfigurationTypeWork)
    configurationTypeWorks: ConfigurationTypeWork[];

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ConfigurationUtil)
    configurationUtil: ConfigurationUtil[];

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => AsignacionUserRol)
    assignment_user: AsignacionUserRol[]

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => WorkerAssigment)
    workerAssigment: WorkerAssigment[]
}

export class ConfigurationTypeMachine {
    @IsInt()
    @IsNotEmpty()
    id: number;
}

export class ConfigurationTypeDagme {
    @IsInt()
    @IsNotEmpty()
    id: number;
}

export class ConfigurationTypeWork {
    @IsInt()
    @IsNotEmpty()
    id: number;
}

export class ConfigurationUtil {
    @IsInt()
    @IsNotEmpty()
    id: number;
}

export class AsignacionUserRol {
    @IsInt()
    @IsNotEmpty()
    id: number
}

export class WorkerAssigment {
    @IsInt()
    @IsNotEmpty()
    id: number
}