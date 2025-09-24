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
import { ConfigurationUtilService } from 'src/infrastructure/ag_configuration_utils/service/configuration_utils.service';
import { CreateConfigurationUtilDto, UpdateConfigurationUtilDto } from 'src/presentation/dtos/ag_configuration_utils/index.dto';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';
import { FindById, PaginationDto } from 'src/common/dto/index.dto';
import { 
  CreateConfigurationUtilUseCase,
  UpdateConfigurationUtilUseCase,
  ListConfigurationUtilUseCase,
  FindByConfigurationUtilUseCase,
  FindAllDataConfigurationUtilUseCase,
  DeleteConfigurationUtilUseCase
} from 'src/application/ag_configuration_utils/use-cases/index.use-case'

@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/configuration-utils')
export class ConfigurationUtilController {
  constructor(
    private readonly configurationUtilsService: ConfigurationUtilService,
    private readonly createConfigurationUtilUseCase : CreateConfigurationUtilUseCase,
    private readonly updateConfigurationUtilUseCase : UpdateConfigurationUtilUseCase,
    private readonly listConfigurationUtilUseCase : ListConfigurationUtilUseCase,
    private readonly findByConfigurationUtilUseCase : FindByConfigurationUtilUseCase,
    private readonly findAllDataConfigurationUtilUseCase : FindAllDataConfigurationUtilUseCase,
    private readonly deleteConfigurationUtilUseCase : DeleteConfigurationUtilUseCase,
  ) {}

  @Post()
  create(
    @Body() createConfigurationUtilDto: CreateConfigurationUtilDto,
    @Request() req,
  ) {
    const userId: number = req.user.userId;
    return this.createConfigurationUtilUseCase.execute(
      createConfigurationUtilDto, 
      userId);
  }

  @Get('index')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.listConfigurationUtilUseCase.execute(paginationDto);
  }

  @Get()
  findAllData() {
    return this.findAllDataConfigurationUtilUseCase.execute();
  }

  @Get(':id')
    findOne(@Param('id') id: string) {
      const findById: FindById = {
        id: Number(id),
      };
      console.log("Para buscar: ", findById);
      return this.findByConfigurationUtilUseCase.execute(findById);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Request() req,
    @Body() updateConfigurationUtilDto: UpdateConfigurationUtilDto,
  ) {
    console.log('id: ', id);
    console.log('update: ', updateConfigurationUtilDto);
    return this.updateConfigurationUtilUseCase.execute(
      +id,
      updateConfigurationUtilDto,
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
      return this.deleteConfigurationUtilUseCase.execute(deleteId,  req.user.userId,);
    }
}
