/* eslint-disable prettier/prettier */
import { Inject, Injectable } from '@nestjs/common';
import { IRegisterPictureToken } from '../tokens/register_picture.tokens';
import { IRegisterPictureRepository } from 'src/domain/ag_register_picture/interface/register_picture.interface';
import { FindById } from 'src/common/dto/findById.dto';

@Injectable()
export class ListRegisterPictureByRegisterUseCase {
    constructor(
        @Inject(IRegisterPictureToken)
        private readonly registerPictureRepository: IRegisterPictureRepository,
    ) {}

    async execute(dto: FindById) {
        return await this.registerPictureRepository.listPicturesById(dto);
    }
}
