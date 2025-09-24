/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { UpdateConfigurationCarDto } from 'src/presentation/dtos/ag_configuration_cars/index_configuration_cars.dto';
import { IConfigurationCarsToken } from '../tokens/configuration_cars.tokens';
import { IConfigurationCarsRepository } from 'src/domain/ag_configuration_cars/interface/configuration_car.interface';

@Injectable()
export class UpdateConfigurationCarsUseCase {
  constructor(
    @Inject(IConfigurationCarsToken)
    private readonly configurationCarsRepository: IConfigurationCarsRepository,
  ) {}

  async execute(id:number, dto: UpdateConfigurationCarDto, userId: number) {
    return this.configurationCarsRepository.update(id, dto, userId);
  }
}
