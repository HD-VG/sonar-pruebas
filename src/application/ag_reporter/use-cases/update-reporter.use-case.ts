import { Inject, Injectable } from "@nestjs/common";
import { IReporterRepositoryToken } from "../tokens/reporter-repository.tokens";
import { IReporterRepository } from "src/domain/ag_reporter/interface/reporter-repository.interface";
import { UpdateReporterDto } from "src/presentation/dtos/ag_reporter/update-reporter.dto";

@Injectable()
export class UpdateReporterUseCase{
    constructor(
        @Inject(IReporterRepositoryToken)
        private readonly reporterRepository: IReporterRepository
    ){}

    async execute (id:number, dto:UpdateReporterDto, userId:number){
        return await this.reporterRepository.update(id, dto, userId);
    }
}