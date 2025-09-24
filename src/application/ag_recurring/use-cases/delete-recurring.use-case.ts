/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { IRecurringToken } from '../tokens/recurring.tokens';
import { IRecurringRepository } from 'src/domain/ag_recurring/interface/recurring.interface';
import { FindById } from 'src/common/dto/findById.dto';

@Injectable()
export class DeleteRecurringUseCase {
  constructor(
    @Inject(IRecurringToken)
    private readonly recurringRepository: IRecurringRepository,
  ) {}

  async execute(dto: FindById,userId: number) {
    return await this.recurringRepository.delete(dto,userId);
  }
}
