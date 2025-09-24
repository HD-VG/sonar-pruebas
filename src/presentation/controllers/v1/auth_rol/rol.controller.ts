/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CreateRolDto, UpdateRolDto } from 'src/presentation/dtos/auth_rol/index.dto';
import { PaginationDto, FindById, DeleteManyDto } from 'src/common/dto/index.dto';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';

import {
  CreateRolUseCase,
  DeleteMultiplyRolUseCase,
  DeleteRolUseCase,
  FindAllRolUseCase,
  ListRolUseCase,
  UpdateRolUseCase,
  FindByIdRolUseCase
} from 'src/application/auth_rol/use-case/index.use-case';
@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/rol')
export class RolController {
  constructor(
    private readonly createRolUseCase: CreateRolUseCase,
    private readonly deleteMultiplyRolUseCase: DeleteMultiplyRolUseCase,
    private readonly deleteRolUseCase: DeleteRolUseCase,
    private readonly findAllRolUseCase: FindAllRolUseCase,
    private readonly listRolUseCase: ListRolUseCase,
    private readonly updateRolUseCase: UpdateRolUseCase,
    private readonly findByIdRolUseCase: FindByIdRolUseCase,
  ) { }

  @Post()
  create(@Body() createRolDto: CreateRolDto, @Request() req) {
    const userId: number = req.user.userId;
    return this.createRolUseCase.execute(createRolDto, userId);
  }

  @Post('removeMultiply')
  removeMultiply(@Body() removeMultiply: DeleteManyDto, @Request() req) {
    const userId: number = req.user.userId;
    return this.deleteMultiplyRolUseCase.execute(removeMultiply, userId);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.findAllRolUseCase.execute(paginationDto);
  }

  @Get('listRol')
  listRol() {
    return this.listRolUseCase.execute();
  }

  @Get('getById/:id')
  findOne(@Param('id') id: string, @Query() findById: FindById) {
    return this.findByIdRolUseCase.execute(findById);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() updateRolDto: UpdateRolDto, @Request() req) {
    const userId: number = req.user.userId;
    return this.updateRolUseCase.execute(id, updateRolDto, userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Query() findById: FindById, @Request() req) {
    const userId: number = req.user.userId;
    return this.deleteRolUseCase.execute(findById, userId);
  }
}
