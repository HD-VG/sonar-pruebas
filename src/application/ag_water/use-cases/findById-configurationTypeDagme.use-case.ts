/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { IWaterToken } from '../tokens/worker.tocken';
import { IWaterRepository } from 'src/domain/ag_water/interface/water.interface';
import { FindById } from 'src/common/dto/findById.dto';

@Injectable()
export class FindByWaterUseCase {
  constructor(
    @Inject(IWaterToken)
    private readonly waterRepository: IWaterRepository,
  ) {}

  async execute(dto: FindById) {
    return await this.waterRepository.findOne(dto);
  }
}
