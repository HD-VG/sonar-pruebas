/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateApplicantDto {
  @IsString()
  @IsNotEmpty()
  entity_name: string;

  @IsString()
  @IsNotEmpty()
  location: string;

  @IsString()
  @IsNotEmpty()
  reference_person: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsNotEmpty()
  chainOfCustody: number
}
