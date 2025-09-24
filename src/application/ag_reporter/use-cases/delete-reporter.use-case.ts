import { Inject, Injectable } from "@nestjs/common";
import { IReporterRepositoryToken } from "../tokens/reporter-repository.tokens";
import { IReporterRepository } from "src/domain/ag_reporter/interface/reporter-repository.interface";
import { FindById } from "src/common/dto/findById.dto";

@Injectable()
export class DeleteReporterUseCase{
    constructor(
        @Inject(IReporterRepositoryToken)
        private readonly reporterRepository: IReporterRepository
    ){}

    async execute(dto: FindById, userId:number){
        return await this.reporterRepository.delete(dto,userId);
    }
}