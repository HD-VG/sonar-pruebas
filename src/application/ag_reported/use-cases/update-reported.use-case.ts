import { Inject, Injectable } from "@nestjs/common";
import { IReportedRepositoryToken } from "../tokens/reported-repository.tokens";
import { IReportedRepository } from "src/domain/ag_reported/interface/reported-repository.interface";
import { UpdateReportedDto } from "src/presentation/dtos/ag_reported/update-reported.dto";

@Injectable()
export class UpdateReportedUseCase{
    constructor(
        @Inject(IReportedRepositoryToken)
        private readonly reportedRepository: IReportedRepository
    ){}

    async execute (id:number, dto:UpdateReportedDto, userId:number){
        return await this.reportedRepository.update(id, dto, userId);
    }
}