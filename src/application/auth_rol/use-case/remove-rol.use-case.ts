/* eslint-disable prettier/prettier */
import { Injectable, Inject } from '@nestjs/common';
import { IRolRepository } from 'src/domain/auth_rol/interface/rol.interfac';
import { IRolRepositoryToken } from '../tokens/rol-repository.tokens';
import { FindById } from 'src/common/dto/findById.dto';

@Injectable()
export class DeleteRolUseCase {
  constructor(
    @Inject(IRolRepositoryToken) 
    private readonly rolRepository: IRolRepository
  ) {}

  async execute(dto: FindById, userId: number) {
    return await this.rolRepository.delete(dto, userId);
  }
}