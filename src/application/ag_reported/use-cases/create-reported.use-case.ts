import { Inject, Injectable } from "@nestjs/common";
import { IReportedRepositoryToken } from "../tokens/reported-repository.tokens";
import { IReportedRepository } from "src/domain/ag_reported/interface/reported-repository.interface";
import { CreateReportedDto } from "src/presentation/dtos/ag_reported/create-reported.dto";

@Injectable()
export class CreateReportedUseCase {
    constructor(
        @Inject(IReportedRepositoryToken)
        private readonly reportedRepository: IReportedRepository,
    ) {}

    async execute (dto: CreateReportedDto, userId:number){
        return this.reportedRepository.create(dto, userId);
    }
}