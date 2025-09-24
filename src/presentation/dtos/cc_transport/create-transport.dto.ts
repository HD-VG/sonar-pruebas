/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateTransportDto {
  @IsNotEmpty()
  @IsString()
  responsable: string;

  @IsNotEmpty()
  @IsString()
  distance_traveled: string;

  @IsNotEmpty()
  @IsString()
  conservative_arrival_stretch: string;

  @IsNotEmpty()
  @IsString()
  maximum_stretch: string;

  @IsNotEmpty()
  @IsString()
  init_date: Date;

  @IsNotEmpty()
  @IsString()
  end_date: Date;

  @IsNotEmpty()
  @IsString()
  init_time: string;

  @IsNotEmpty()
  @IsString()
  end_time: string;

  @IsNotEmpty()
  @IsNumber()
  chainOfCustody: number;
}
