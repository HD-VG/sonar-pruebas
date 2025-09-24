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
import { ConfigurationTypeDagmeService } from 'src/infrastructure/ag_configuration_type_dagme/service/configuration_type_dagme.service';
import {
  CreateConfigurationTypeDagmeDto,
  UpdateConfigurationTypeDagmeDto,
} from 'src/presentation/dtos/ag_configuration_type_dagme/index.dto';
import { FindById, PaginationDto } from 'src/common/dto/index.dto';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';
import {
  CreateConfigurationTypeDagmeUseCase,
  UpdateConfigurationTypeDagmeUseCase,
  ListConfigurationTypeDagmeUseCase,
  FindByConfigurationTypeDagmeUseCase,
  FindAllDataConfigurationTypeDagmeUseCase,
  DeleteConfigurationTypeDagmeUseCase
} from 'src/application/ag_configuration_type_dagme/use-cases/index.use-case'
@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/configuration-type-dagme')
export class ConfigurationTypeDagmeController {
  constructor(
    private readonly configurationTypeDagmeService: ConfigurationTypeDagmeService,
    private readonly createConfigurationTypeDagmeUseCase : CreateConfigurationTypeDagmeUseCase,
    private readonly updateConfigurationTypeDagmeUseCase : UpdateConfigurationTypeDagmeUseCase,
    private readonly listConfigurationTypeDagmeUseCase : ListConfigurationTypeDagmeUseCase,
    private readonly findByConfigurationTypeDagmeUseCase : FindByConfigurationTypeDagmeUseCase,
    private readonly findAllDataConfigurationTypeDagmeUseCase : FindAllDataConfigurationTypeDagmeUseCase,
    private readonly deleteConfigurationTypeDagmeUseCase : DeleteConfigurationTypeDagmeUseCase,
  ) {}

  @Post()
  create(
    @Body() createConfigurationTypeDagmeDto: CreateConfigurationTypeDagmeDto,
    @Request() req,
  ) {
    return this.createConfigurationTypeDagmeUseCase.execute(
      createConfigurationTypeDagmeDto, 
      req.user.userId)
  }

  @Get('index')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.listConfigurationTypeDagmeUseCase.execute(paginationDto);
  }

  @Get()
  findAllData() {
    return this.findAllDataConfigurationTypeDagmeUseCase.execute();
  }

@Get(':id')
  findOne(@Param('id') id: string) {
    const findById: FindById = {
      id: Number(id),
    };
    console.log("Para buscar: ", findById);
    return this.findByConfigurationTypeDagmeUseCase.execute(findById);
}


  @Patch(':id')
  update(
    @Param('id') id: string,
    @Request() req,
    @Body() updateConfigurationTypeDagmeDto: UpdateConfigurationTypeDagmeDto,
  ) {
    console.log("id: ", id)
    console.log("update: ",updateConfigurationTypeDagmeDto)
    return this.updateConfigurationTypeDagmeUseCase.execute(
      +id,
      updateConfigurationTypeDagmeDto, 
      req.user.userId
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
    return this.deleteConfigurationTypeDagmeUseCase.execute(deleteId,  req.user.userId,);
  }

}
