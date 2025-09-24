import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { CreateReportedDto } from 'src/presentation/dtos/ag_reported/create-reported.dto';
import { UpdateReportedDto } from 'src/presentation/dtos/ag_reported/update-reported.dto';
import { JwtAuthGuard } from 'src/infrastructure/auth/guards/jwt-auth.guard';
import { JwtStrategy } from 'src/infrastructure/auth/guards/jwt-strategy.guard';
import { CreateReportedUseCase ,
  DeleteReportedUseCase ,
  UpdateReportedUseCase ,
  ListReportedUseCase ,
  FindByIdReportedUseCase ,
  IndexReportedUseCase } from 'src/application/ag_reported/use-cases/index.use-case';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { FindById } from 'src/common/dto/findById.dto';

@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/reported')
export class ReportedController {
  constructor(
    private readonly createReportedUseCase: CreateReportedUseCase,
    private readonly updateReportedUseCase: UpdateReportedUseCase,
    private readonly deleteReportedUseCase: DeleteReportedUseCase,
    private readonly listReportedUseCase: ListReportedUseCase,
    private readonly findByIdReportedUseCase: FindByIdReportedUseCase,
    private readonly indexReportedUseCase: IndexReportedUseCase,
  ) {}

  @Post()
  create(@Body() createReportedDto: CreateReportedDto, @Request() req) {
    return this.createReportedUseCase.execute(createReportedDto, req.user.userId);
  }

  @Get('list/pagination')
  findAllPaginated(@Query() paginationDto: PaginationDto) {
    return this.indexReportedUseCase.execute(paginationDto);
  }

  @Get('list')
  findAll() {
    return this.listReportedUseCase.execute();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.findByIdReportedUseCase.execute({ id });
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateReportedDto: UpdateReportedDto,
    @Request() req,
  ) {
    return this.updateReportedUseCase.execute(+id, updateReportedDto, req.user.userId);
  }

  @Delete(':id')
  remove(@Param() findById: FindById, @Request() req) {
    return this.deleteReportedUseCase.execute(findById, req.user.userId);
  }
}
