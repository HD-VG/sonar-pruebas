/* eslint-disable prettier/prettier */
import { Inject, Injectable } from "@nestjs/common";
import { IRegisterRepositoryToken } from "../tokens/register-repository.tokens";
import { IRegisterRepository } from "src/domain/ag_register/interface/register-repository.interface";
import { FindById } from "src/common/dto/findById.dto";

@Injectable()
export class PrintResumenRegisterUseCase{
    constructor(
        @Inject(IRegisterRepositoryToken)
        private readonly registerRepository: IRegisterRepository
    ){}
    async execute (dto: FindById){
        return await this.registerRepository.printResumen(dto);
    }
}