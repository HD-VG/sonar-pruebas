/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { CreateWaterDto } from 'src/presentation/dtos/ag_water/index.dto';
import { IWaterToken } from '../tokens/worker.tocken';
import { IWaterRepository } from 'src/domain/ag_water/interface/water.interface';

@Injectable()
export class CreateWaterUseCase {
  constructor(
    @Inject(IWaterToken)
    private readonly waterRepository: IWaterRepository,
  ) {}

  async execute(dto: CreateWaterDto, userId: number) {
    return this.waterRepository.create(dto, userId);
  }
}
