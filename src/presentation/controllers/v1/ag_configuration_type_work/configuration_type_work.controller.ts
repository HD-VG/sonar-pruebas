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
import { ConfigurationTypeWorkService } from 'src/infrastructure/ag_configuration_type_work/service/configuration_type_work.service';
import {
  CreateConfigurationTypeWorkDto,
  UpdateConfigurationTypeWorkDto,
} from 'src/presentation/dtos/ag_configuration_type_work/index.dto';
import { PaginationDto, FindById } from 'src/common/dto/index.dto';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';
import { 
  CreateConfigurationTypeWorkUseCase,
  UpdateConfigurationTypeWorkUseCase,
  ListConfigurationTypeWorkUseCase,
  FindByConfigurationTypeWorkUseCase,
  FindAllDataConfigurationTypeWorkUseCase,
  DeleteConfigurationTypeWorkUseCase
} from 'src/application/ag_configuration_type_work/use-cases/index.use-case'

@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/configuration-type-work')
export class ConfigurationTypeWorkController {
  constructor(
    private readonly configurationTypeWorkService: ConfigurationTypeWorkService,
    private readonly createConfigurationTypeWorkUseCase : CreateConfigurationTypeWorkUseCase,
    private readonly updateConfigurationTypeWorkUseCase : UpdateConfigurationTypeWorkUseCase,
    private readonly listConfigurationTypeWorkUseCase : ListConfigurationTypeWorkUseCase,
    private readonly findByConfigurationTypeWorkUseCase : FindByConfigurationTypeWorkUseCase,
    private readonly findAllDataConfigurationTypeWorkUseCase : FindAllDataConfigurationTypeWorkUseCase,
    private readonly deleteConfigurationTypeWorkUseCase : DeleteConfigurationTypeWorkUseCase,
  ) {}

  @Post()
  create(
    @Body() createConfigurationTypeWorkDto: CreateConfigurationTypeWorkDto,
    @Request() req,
  ) {
    const userId: number = req.user.userId;
    return this.createConfigurationTypeWorkUseCase.execute(
      createConfigurationTypeWorkDto,
      userId,
    );
  }

  @Get('index')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.listConfigurationTypeWorkUseCase.execute(paginationDto);
  }

  @Get()
  findAllData() {
    return this.findAllDataConfigurationTypeWorkUseCase.execute();
  }

  @Get(':id')
    findOne(@Param('id') id: string) {
      const findById: FindById = {
        id: Number(id),
      };
      console.log("Para buscar: ", findById);
      return this.findByConfigurationTypeWorkUseCase.execute(findById);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Request() req,
    @Body() updateConfigurationTypeWorkDto: UpdateConfigurationTypeWorkDto,
  ) {
    console.log('id: ', id);
    console.log('update: ', updateConfigurationTypeWorkDto);
    return this.updateConfigurationTypeWorkUseCase.execute(
      +id,
      updateConfigurationTypeWorkDto,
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
      return this.deleteConfigurationTypeWorkUseCase.execute(deleteId,  req.user.userId,);
    }
}
