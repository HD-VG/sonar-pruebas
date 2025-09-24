/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/swagger';
import { CreateApplicantDto } from './create-applicant.dto';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class UpdateApplicantDto extends PartialType(CreateApplicantDto) {
  @IsNotEmpty()
  @IsNumber()
  id: number;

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
}
