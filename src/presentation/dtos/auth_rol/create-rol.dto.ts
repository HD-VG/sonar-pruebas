/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateRolDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  permisos: Permission[]

  @IsOptional()
  monthly_basic?: number;
}

export class Permission {
  @IsNotEmpty()
  id_permission: number;

  @IsOptional()
  name?: string
}
