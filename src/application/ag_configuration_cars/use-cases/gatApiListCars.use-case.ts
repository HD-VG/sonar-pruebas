/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { IConfigurationCarsToken } from '../tokens/configuration_cars.tokens';
import { IConfigurationCarsRepository } from 'src/domain/ag_configuration_cars/interface/configuration_car.interface';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Injectable()
export class GetListConfigurationCarsUseCase {
    constructor(
        @Inject(IConfigurationCarsToken)
        private readonly configurationTypeCarsRepository: IConfigurationCarsRepository,
    ) {}

    async execute(paginationDto: PaginationDto) {
        return this.configurationTypeCarsRepository.list(paginationDto);
    }
}
