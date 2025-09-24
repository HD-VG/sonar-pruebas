/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateAdminConfigurationDto {
  @IsNotEmpty()
  @IsString()
  code_configuration: string;

  @IsNotEmpty()
  @IsString()
  version_configuration: string;

  @IsNotEmpty()
  @IsString()
  message_configuration: string;
}
