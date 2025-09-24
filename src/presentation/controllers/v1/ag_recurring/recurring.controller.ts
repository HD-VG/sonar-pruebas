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
import { RecurringService } from 'src/infrastructure/ag_recurring/service/recurring.service';
import {
  CreateRecurringDto,
  UpdateRecurringDto,
} from 'src/presentation/dtos/ag_recurring/index.dto';
import { FindById, PaginationDto } from 'src/common/dto/index.dto';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';
import {
  CreateRecurringUseCase,
  UpdateRecurringUseCase,
  ListRecurringUseCase,
  FindByRecurringUseCase,
  FindAllDataRecurringUseCase,
  DeleteRecurringUseCase
} from 'src/application/ag_recurring/use-cases/index.use-case'
@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/recurring')
export class RecurringController {
  constructor(
    private readonly recurringService: RecurringService,
    private readonly createRecurringUseCase : CreateRecurringUseCase,
    private readonly updateRecurringUseCase : UpdateRecurringUseCase,
    private readonly listRecurringUseCase : ListRecurringUseCase,
    private readonly findByRecurringUseCase : FindByRecurringUseCase,
    private readonly findAllDataRecurringUseCase : FindAllDataRecurringUseCase,
    private readonly deleteRecurringUseCase : DeleteRecurringUseCase,
  ) {}

  @Post()
  create(
    @Body() createRecurringDto: CreateRecurringDto,
    @Request() req,
  ) {
    return this.createRecurringUseCase.execute(
      createRecurringDto, 
      req.user.userId)
  }

  @Get('index')
  findAll(@Query() paginationDto: PaginationDto) {
    return this.listRecurringUseCase.execute(paginationDto);
  }

  @Get()
  findAllData() {
    return this.findAllDataRecurringUseCase.execute();
  }

@Get(':id')
  findOne(@Param('id') id: string) {
    const findById: FindById = {
      id: Number(id),
    };
    console.log("Para buscar: ", findById);
    return this.findByRecurringUseCase.execute(findById);
}


  @Patch(':id')
  update(
    @Param('id') id: string,
    @Request() req,
    @Body() updateRecurringDto: UpdateRecurringDto,
  ) {
    console.log("id: ", id)
    console.log("update: ",updateRecurringDto)
    return this.updateRecurringUseCase.execute(
      +id,
      updateRecurringDto, 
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
    return this.deleteRecurringUseCase.execute(deleteId,  req.user.userId,);
  }

}
