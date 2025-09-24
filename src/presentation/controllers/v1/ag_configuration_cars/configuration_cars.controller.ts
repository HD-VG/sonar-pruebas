/* eslint-disable prettier/prettier */
import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  UseGuards,
  Request,
  Query
} from '@nestjs/common';
import { ConfigurationCarsService } from 'src/infrastructure/ag_configuration_cars/services/configuration_cars.service';
import { CreateConfigurationCarDto, UpdateConfigurationCarDto } from 'src/presentation/dtos/ag_configuration_cars/index_configuration_cars.dto';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';
import { FindById, PaginationDto } from 'src/common/dto/index.dto';
import { 
  CreateConfigurationCarsUseCase,
  UpdateConfigurationCarsUseCase,
  ListConfigurationCarsUseCase,
  FindByConfigurationCarsUseCase,
  FindAllDataConfigurationCarsUseCase,
  DeleteConfigurationCarsUseCase, 
  GetApiCarsUseCase,
  GetApiByIdCarsUseCase,
  GetListConfigurationCarsUseCase
} from 'src/application/ag_configuration_cars/use-cases/index.use-case'
import * as dotenv from 'dotenv';
dotenv.config();
@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/configuration-cars')
export class ConfigurationCarsController {
  constructor(
    private readonly configurationCarsService: ConfigurationCarsService,
    private readonly createConfigurationCarsUseCase : CreateConfigurationCarsUseCase,
    private readonly updateConfigurationCarsUseCase : UpdateConfigurationCarsUseCase,
    private readonly listConfigurationCarsUseCase : ListConfigurationCarsUseCase,
    private readonly findByConfigurationCarsUseCase : FindByConfigurationCarsUseCase,
    private readonly findAllDataConfigurationCarsUseCase : FindAllDataConfigurationCarsUseCase,
    private readonly deleteConfigurationCarsUseCase : DeleteConfigurationCarsUseCase,
    private readonly getApiUseCase : GetApiCarsUseCase,
    private readonly getByIdApiUseCase: GetApiByIdCarsUseCase,
    private readonly getApiListUseCase : GetListConfigurationCarsUseCase,
  ) {}

  @Post()
  create(
    @Body() createConfigurationCarsDto: CreateConfigurationCarDto,
    @Request() req,
  ) {
    const userId: number = req.user.userId;
    return this.createConfigurationCarsUseCase.execute(
      createConfigurationCarsDto, 
      userId);
  }

  @Get('index')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.listConfigurationCarsUseCase.execute(paginationDto);
  }

  @Get('dataRRHH')
  findAllCars() {
    return this.getApiUseCase.execute();
  }

  @Get('dataRRHH/:id')
  findIdCars(@Param('id') id: number) {
      console.log("Para buscar: ", id);
      return this.getByIdApiUseCase.execute(id);
  }
  //no implementar..... mucha cosa
  @Get('listdataRRHH/index')
  findAllApilist(@Query() paginationDto: PaginationDto) {
    return this.getApiListUseCase.execute(paginationDto);
  }

  @Get()
  findAllData() {
    return this.findAllDataConfigurationCarsUseCase.execute();
  }

  @Get(':id')
    findOne(@Param('id') id: string) {
      const findById: FindById = {
        id: Number(id),
      };
      console.log("Para buscar: ", findById);
      return this.findByConfigurationCarsUseCase.execute(findById);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Request() req,
    @Body() updateConfigurationCarsDto: UpdateConfigurationCarDto,
  ) {
    console.log('id: ', id);
    console.log('update: ', updateConfigurationCarsDto);
    return this.updateConfigurationCarsUseCase.execute(
      +id,
      updateConfigurationCarsDto,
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
      return this.deleteConfigurationCarsUseCase.execute(deleteId,  req.user.userId,);
    }
}
