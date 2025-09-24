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
import { ConfigurationTypeMaterialService } from 'src/infrastructure/ag_configuration_type_material/service/configuration_type_material.service';
import {
  CreateConfigurationTypeMaterialDto,
  UpdateConfigurationTypeMaterialDto,
} from 'src/presentation/dtos/ag_configuration_type_material/index.dto';
import { FindById, PaginationDto } from 'src/common/dto/index.dto';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';
import { 
  CreateConfigurationTypeMaterialUseCase,
  UpdateConfigurationTypeMaterialUseCase,
  ListConfigurationTypeMaterialUseCase,
  FindByConfigurationTypeMaterialUseCase,
  FindAllDataConfigurationTypeMaterialUseCase,
  DeleteConfigurationTypeMaterialUseCase,
  GetApiByIdMaterialUseCase,
  GetApiMaterialUseCase,
  GetListConfigurationMaterialUseCase,
} from 'src/application/ag_configuration_type_material/use-cases/index.use-case'
@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/configuration-type-material')
export class ConfigurationTypeMaterialController {
  constructor(
    private readonly configurationTypeMaterialService: ConfigurationTypeMaterialService,
    private readonly createConfigurationTypeMaterialUseCase : CreateConfigurationTypeMaterialUseCase,
    private readonly updateConfigurationTypeMaterialUseCase : UpdateConfigurationTypeMaterialUseCase,
    private readonly listConfigurationTypeMaterialUseCase : ListConfigurationTypeMaterialUseCase,
    private readonly findByConfigurationTypeMaterialUseCase : FindByConfigurationTypeMaterialUseCase,
    private readonly findAllDataConfigurationTypeMaterialUseCase : FindAllDataConfigurationTypeMaterialUseCase,
    private readonly deleteConfigurationTypeMaterialUseCase : DeleteConfigurationTypeMaterialUseCase,
    private readonly getApiByIdMaterialUseCase : GetApiByIdMaterialUseCase,
    private readonly getApiMaterialUseCase :   GetApiMaterialUseCase,
    private readonly getListConfigurationMaterialUseCase :   GetListConfigurationMaterialUseCase,
  ) {}

  @Post()
  create(
    @Body()
    createConfigurationTypeMaterialDto: CreateConfigurationTypeMaterialDto,
    @Request() req,
  ) {
    return this.createConfigurationTypeMaterialUseCase.execute(
      createConfigurationTypeMaterialDto,
      req.user.userId,
    );
  }

  @Get('index')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.listConfigurationTypeMaterialUseCase.execute(paginationDto);
  }

  @Get()
  findAllData() {
    return this.findAllDataConfigurationTypeMaterialUseCase.execute();
  }

  @Get('poseidon/index')
  findAllApi(@Query() paginationDto: PaginationDto) {
    return this.getListConfigurationMaterialUseCase.execute(paginationDto);
  }
 
  @Get('poseidon')
  findAllDataApi() {
    return this.getApiMaterialUseCase.execute();
  }
  @Get(':id')
    findOne(@Param('id') id: string) {
      const findById: FindById = {
        id: Number(id),
      };
      console.log("Para buscar: ", findById);
      return this.findByConfigurationTypeMaterialUseCase.execute(findById);
  }
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body()
    updateConfigurationTypeMaterialDto: UpdateConfigurationTypeMaterialDto,
    @Request() req
  ) {
    return this.updateConfigurationTypeMaterialUseCase.execute(
      +id,
      updateConfigurationTypeMaterialDto,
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
      return this.deleteConfigurationTypeMaterialUseCase.execute(deleteId,  req.user.userId,);
    }
}
