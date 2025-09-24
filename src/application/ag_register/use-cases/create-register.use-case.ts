import { Inject, Injectable } from "@nestjs/common";
import { IRegisterRepositoryToken } from "../tokens/register-repository.tokens";
import { IRegisterRepository } from "src/domain/ag_register/interface/register-repository.interface";
import { CreateRegisterDto } from "src/presentation/dtos/ag_register/create-register.dto";

@Injectable()
export class CreateRegisterUseCase {
    constructor(
        @Inject(IRegisterRepositoryToken)
        private readonly registerRepository: IRegisterRepository,
    ){}

    async execute (dto: CreateRegisterDto, userId:number){
        return this.registerRepository.create(dto, userId);
    }
}