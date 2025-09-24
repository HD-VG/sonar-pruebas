/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { CreateRecurringDto } from 'src/presentation/dtos/ag_recurring/index.dto';
import { IRecurringToken } from '../tokens/recurring.tokens';
import { IRecurringRepository } from 'src/domain/ag_recurring/interface/recurring.interface';

@Injectable()
export class CreateRecurringUseCase {
  constructor(
    @Inject(IRecurringToken)
    private readonly recurringRepository: IRecurringRepository,
  ) {}

  async execute(dto: CreateRecurringDto, userId: number) {
    return this.recurringRepository.create(dto, userId);
  }
}
