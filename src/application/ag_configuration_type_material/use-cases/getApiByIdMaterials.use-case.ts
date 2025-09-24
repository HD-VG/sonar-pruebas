/* eslint-disable prettier/prettier */
//este sera el caso de uso para ver los Material de la api 
import { Inject, Injectable } from '@nestjs/common';
import { IConfigurationTypeMaterialToken } from '../tokens/configuration_type_material.tokens';
import { IConfigurationTypeMaterialRepository } from 'src/domain/ag_configuration_type_material/interface/configuration_type_material.interface';

@Injectable()
export class GetApiByIdMaterialUseCase {
    constructor(
        @Inject(IConfigurationTypeMaterialToken)
        private readonly configurationTypeMaterialRepository: IConfigurationTypeMaterialRepository,
    ) {}

    async execute(id:number) {
        return this.configurationTypeMaterialRepository.findByIdDataApi(id);
    }
}
