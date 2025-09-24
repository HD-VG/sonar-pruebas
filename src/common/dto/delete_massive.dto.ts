/* eslint-disable prettier/prettier */
import { IsArray, IsNotEmpty, IsPositive } from 'class-validator';

export class DeleteManyDto {
    @IsArray()
    @IsPositive({ each: true })
    @IsNotEmpty()
    id: number[];
}
