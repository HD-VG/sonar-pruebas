/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { UpdateWaterDto } from 'src/presentation/dtos/ag_water/index.dto';
import { IWaterToken } from '../tokens/worker.tocken';
import { IWaterRepository } from 'src/domain/ag_water/interface/water.interface';

@Injectable()
export class UpdateWaterUseCase {
  constructor(
    @Inject(IWaterToken)
    private readonly waterRepository: IWaterRepository,
  ) {}

  async execute(id:number ,dto: UpdateWaterDto, userId: number) {
    return this.waterRepository.update(id, dto, userId);
  }
}
