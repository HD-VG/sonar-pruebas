/* eslint-disable prettier/prettier */
import { PartialType } from '@nestjs/swagger';
import { CreateAdminConfigurationDto } from './create-admin_configuration.dto';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdateAdminConfigurationDto extends PartialType(
  CreateAdminConfigurationDto,
) {
  @IsNotEmpty()
  id: number;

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
