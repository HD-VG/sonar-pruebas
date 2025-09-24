/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { UpdateRecurringDto } from 'src/presentation/dtos/ag_recurring/index.dto';
import { IRecurringToken } from '../tokens/recurring.tokens';
import { IRecurringRepository } from 'src/domain/ag_recurring/interface/recurring.interface';

@Injectable()
export class UpdateRecurringUseCase {
  constructor(
    @Inject(IRecurringToken)
    private readonly recurringRepository: IRecurringRepository,
  ) {}

  async execute(id:number ,dto: UpdateRecurringDto, userId: number) {
    return this.recurringRepository.update(id, dto, userId);
  }
}
