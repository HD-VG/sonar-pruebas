import { Controller, Get, Post, Body, Patch, Param, Delete, Request, UseGuards } from '@nestjs/common';
import { UpdateReporterDto } from 'src/presentation/dtos/ag_reporter/update-reporter.dto';
import { CreateReporterDto } from 'src/presentation/dtos/ag_reporter/create-reporter.dto';
import { 
  CreateReporterUseCase ,
  UpdateReporterUseCase ,
  DeleteReporterUseCase ,
  ListReporterUseCase ,
  FindByIdReporterUseCase } from 'src/application/ag_reporter/use-cases/index.use.case';
import { FindById } from 'src/common/dto/findById.dto';
import { JwtAuthGuard } from 'src/infrastructure/auth/guards/jwt-auth.guard';
import { JwtStrategy } from 'src/infrastructure/auth/guards/jwt-strategy.guard';

@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/reporter')
export class ReporterController {
  constructor(
    private readonly createReporterUseCase: CreateReporterUseCase,
    private readonly updateReporterUseCase: UpdateReporterUseCase,
    private readonly deleteReporterUseCase: DeleteReporterUseCase,
    private readonly listReporterUseCase: ListReporterUseCase,
    private readonly findByIdReporterUseCase: FindByIdReporterUseCase,

  ) {}

  @Post()
  create(@Body() createReporterDto: CreateReporterDto, @Request() req) {
    return this.createReporterUseCase.execute(
      createReporterDto, 
      req.user.userId
    );
  }

  @Get('/list')
  findAll() {
    return this.listReporterUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.findByIdReporterUseCase.execute({ id });
  }

  @Patch(':id')
  update(
    @Param('id') id: number, 
    @Body() updateReporterDto: UpdateReporterDto,
    @Request() req,
  ) {
    return this.updateReporterUseCase.execute(+id, updateReporterDto, req.user.userId);
  }

  @Delete(':id')
  remove(@Param() findById: FindById, @Request() req) {
    return this.deleteReporterUseCase.execute(findById, req.user.userId);
  }
}
