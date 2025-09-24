/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { CreateConfigurationCarDto } from 'src/presentation/dtos/ag_configuration_cars/index_configuration_cars.dto';
import { IConfigurationCarsToken } from '../tokens/configuration_cars.tokens';
import { IConfigurationCarsRepository } from 'src/domain/ag_configuration_cars/interface/configuration_car.interface';

@Injectable()
export class CreateConfigurationCarsUseCase {
  constructor(
    @Inject(IConfigurationCarsToken)
    private readonly debtorRepository: IConfigurationCarsRepository,
  ) {}

  async execute(dto: CreateConfigurationCarDto, userId: number) {
    return this.debtorRepository.create(dto, userId);
  }
}
