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
import { WaterService } from 'src/infrastructure/ag_water/services/water.service';
import {
  CreateWaterDto,
  UpdateWaterDto,
} from 'src/presentation/dtos/ag_water/index.dto';
import { FindById, PaginationDto } from 'src/common/dto/index.dto';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';
import {
  CreateWaterUseCase,
  UpdateWaterUseCase,
  ListWaterUseCase,
  FindByWaterUseCase,
  FindAllDataWaterUseCase,
  DeleteWaterUseCase
} from 'src/application/ag_water/use-cases/index.use-case'
@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('water')
export class WaterController {
    constructor(private readonly waterService: WaterService,
    private readonly createWaterUseCase : CreateWaterUseCase,
    private readonly updateWaterUseCase : UpdateWaterUseCase,
    private readonly listWaterUseCase : ListWaterUseCase,
    private readonly findByWaterUseCase : FindByWaterUseCase,
    private readonly findAllDataWaterUseCase : FindAllDataWaterUseCase,
    private readonly deleteWaterUseCase : DeleteWaterUseCase,
  ) {}

  @Post()
  create(@Body() createWaterDto: CreateWaterDto, @Request() req) {
    const userId: number = req.user.userId;
    return this.createWaterUseCase.execute(createWaterDto, userId);
  }

  @Get('index')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.listWaterUseCase.execute(paginationDto);
  }

  @Get()
  findAllData() {
    return this.findAllDataWaterUseCase.execute();
  }

  // @Get('last-coste')
  // findLastCoste() {
  //   return this.waterService.findLastCoste();
  // }

  @Get(':id')
  findOne(@Param('id') id: string/* , @Body() findById: FindById */) {
    const findById: FindById = {
      id: Number(id),
    };
    console.log("Para buscar: ", findById);
    return this.findByWaterUseCase.execute(findById);
  }

  @Patch(':id')
  update(@Param('id') id: string, 
  @Body() updateWaterDto: UpdateWaterDto,
  @Request()  req,
  ) {
    return this.updateWaterUseCase.execute(+id,updateWaterDto,req.user.userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, 
  /* @Body() findById: FindById */
  @Request()  req,
  ) {
    const deleteId: FindById = {
      id: Number(id),
    }
    return this.deleteWaterUseCase.execute(deleteId,req.user.userId);
  }
}
