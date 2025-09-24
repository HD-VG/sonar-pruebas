import { AnswerQuery } from "src/common/dto/answer.dto";
import { FindById } from "src/common/dto/findById.dto";
import { CreateReporterDto } from "src/presentation/dtos/ag_reporter/create-reporter.dto";
import { UpdateReporterDto } from "src/presentation/dtos/ag_reporter/update-reporter.dto";

export interface IReporterRepository{
    create (dto: CreateReporterDto, userId:number): Promise<AnswerQuery | null>;
    update(
        id:number,
        dto: UpdateReporterDto,
        userId: number
    ): Promise<AnswerQuery | null>;
    delete(findById: FindById, user_id:number): Promise<AnswerQuery | null>;
    list(): Promise<AnswerQuery>;
    findById(dto: FindById): Promise<AnswerQuery | null>;
}