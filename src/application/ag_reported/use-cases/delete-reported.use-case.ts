import { Inject, Injectable } from "@nestjs/common";
import { IReportedRepositoryToken } from "../tokens/reported-repository.tokens";
import { IReportedRepository } from "src/domain/ag_reported/interface/reported-repository.interface";
import { FindById } from "src/common/dto/findById.dto";

@Injectable()
export class DeleteReportedUseCase{
    constructor(
        @Inject(IReportedRepositoryToken)
        private readonly reportedRepository: IReportedRepository
    ){}

    async execute(dto: FindById, userId:number){
        return await this.reportedRepository.delete(dto,userId);
    }
}