/* eslint-disable prettier/prettier */
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
  Query,
} from '@nestjs/common';
import { CreateRegisterUseCase,
    DeleteRegisterUseCase, 
    FindByIdRegisterUseCase, 
    ListRegisterUseCase, 
    UpdateRegisterUseCase,
    ChangeStateRegisterUseCase,
    GenerateReportByMonthAndYearRegisterUseCase,
    PrintResumenRegisterUseCase,
    SumAmountByRegisterIdRegisterUseCase,
    SumAmountsByMonthRegisterUseCase,
    PrintRegisterUseCase,
    } from 'src/application/ag_register/use-cases/index-register.use-case';
import { FindById } from 'src/common/dto/findById.dto';
import { JwtAuthGuard } from 'src/infrastructure/auth/guards/jwt-auth.guard';
import { JwtStrategy } from 'src/infrastructure/auth/guards/jwt-strategy.guard';
import { CreateRegisterDto } from 'src/presentation/dtos/ag_register/create-register.dto';
import { UpdateRegisterDto } from 'src/presentation/dtos/ag_register/update-register.dto';

@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/register')
export class RegisterController {
  constructor(
    private readonly createRegisterUseCase: CreateRegisterUseCase,
    private readonly updateRegisterUseCase: UpdateRegisterUseCase,
    private readonly deleteRegisterUseCase: DeleteRegisterUseCase,
    private readonly listRegisterUserCase: ListRegisterUseCase,
    private readonly findByIdRegisterUseCase: FindByIdRegisterUseCase,
    private readonly changeStateRegisterUseCase: ChangeStateRegisterUseCase,
    private readonly generateReportByMonthAndYearRegisterUseCase: GenerateReportByMonthAndYearRegisterUseCase,
    private readonly printResumenRegisterUseCase: PrintResumenRegisterUseCase,
    private readonly sumAmountByRegisterIdRegisterUseCase: SumAmountByRegisterIdRegisterUseCase,
    private readonly sumAmountsByMonthRegisterUseCase: SumAmountsByMonthRegisterUseCase,
    private readonly printRegisterUseCase: PrintRegisterUseCase,
  ) {}

  @Post()
  create(@Body() createRegisterDto: CreateRegisterDto, @Request() req) {
    return this.createRegisterUseCase.execute(
      createRegisterDto,
      req.user.userId,
    );
  }

  @Get('list')
  findAll() {
    return this.listRegisterUserCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.findByIdRegisterUseCase.execute({ id });
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateRegisterDto: UpdateRegisterDto,
    @Request() req,
  ) {
    return this.updateRegisterUseCase.execute(
      +id,
      updateRegisterDto,
      req.user.userId,
    );
  }

  @Delete(':id')
  remove(@Param() findById: FindById, @Request() req) {
    return this.deleteRegisterUseCase.execute(findById, req.user.userId);
  }
  ///////////////////////////////////////////////////////////////
  @Get('change_state/:id')
  changeState(@Query() findById: FindById) {
    return this.changeStateRegisterUseCase.execute(findById);
  }
  @Get('print/:id')
  printRegister(@Query() findById: FindById) {
    return this.printRegisterUseCase.execute(findById);
  }
  @Get('resumen/:id')
  printResumen(@Query() findById: FindById) {
    return this.printResumenRegisterUseCase.execute(findById);
  }
  @Get('getDashboard/chart1')
  getDashboard() {
    return this.sumAmountsByMonthRegisterUseCase.execute();
  }  
  @Get('getLetter/:id')
  getLetter(@Query() findById: FindById){
    return this.sumAmountByRegisterIdRegisterUseCase.execute(findById.id);
  }
  @Get('generateReportByMonthAndYear/:month/:year')
  generateReportByMonthAndYear(
    @Param('month') month: number,
    @Param('year') year: number
  ){
    return this.generateReportByMonthAndYearRegisterUseCase.execute(month, year)
  }
}
