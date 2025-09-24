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
import { ConfigurationTypeMachineService } from 'src/infrastructure/ag_configuration_type_machine/service/configuration_type_machine.service';
import {
  CreateConfigurationTypeMachineDto,
  UpdateConfigurationTypeMachineDto,
} from 'src/presentation/dtos/ag_configuration_type_machine/index.dto';
import { FindById, PaginationDto } from 'src/common/dto/index.dto';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';
import { 
  CreateConfigurationTypeMachineUseCase,
  UpdateConfigurationTypeMachineUseCase,
  ListConfigurationTypeMachineUseCase,
  FindByConfigurationTypeMachineUseCase,
  FindAllDataConfigurationTypeMachineUseCase,
  DeleteConfigurationTypeMachineUseCase
} from 'src/application/ag_configuration_type_machine/use-cases/index.use-case'
@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/configuration-type-machine')
export class ConfigurationTypeMachineController {
  constructor(
    private readonly configurationTypeMachineService: ConfigurationTypeMachineService,
    private readonly createConfigurationTypeMachineUseCase : CreateConfigurationTypeMachineUseCase,
    private readonly updateConfigurationTypeMachineUseCase : UpdateConfigurationTypeMachineUseCase,
    private readonly listConfigurationTypeMachineUseCase : ListConfigurationTypeMachineUseCase,
    private readonly findByConfigurationTypeMachineUseCase : FindByConfigurationTypeMachineUseCase,
    private readonly findAllDataConfigurationTypeMachineUseCase : FindAllDataConfigurationTypeMachineUseCase,
    private readonly deleteConfigurationTypeMachineUseCase : DeleteConfigurationTypeMachineUseCase,
  ) {}

  @Post()
  create(
    @Body()
    createConfigurationTypeMachineDto: CreateConfigurationTypeMachineDto,
    @Request() req,
  ) {
    return this.createConfigurationTypeMachineUseCase.execute(
      createConfigurationTypeMachineDto,
      req.user.userId,
    );
  }

  @Get('index')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.listConfigurationTypeMachineUseCase.execute(paginationDto);
  }

  @Get()
  findAllData() {
    return this.findAllDataConfigurationTypeMachineUseCase.execute();
  }

  @Get(':id')
    findOne(@Param('id') id: string) {
      const findById: FindById = {
        id: Number(id),
      };
      console.log("Para buscar: ", findById);
      return this.findByConfigurationTypeMachineUseCase.execute(findById);
  }
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Request() req,
    @Body() updateConfigurationTypeMachineDto: UpdateConfigurationTypeMachineDto,
  ) {
    //console.log(id)
    return this.updateConfigurationTypeMachineUseCase.execute(
      +id,
      updateConfigurationTypeMachineDto,
      req.user.userId,
    );
  }

  @Delete(':id')
    remove(
      @Param('id') id: string,
      @Request() req,
    ) {
      console.log("Para eliminar: ", id);
      const deleteId: FindById = {
        id: Number(id),
      };
      return this.deleteConfigurationTypeMachineUseCase.execute(deleteId,  req.user.userId,);
    }
}
