import { AnswerQuery } from "src/common/dto/answer.dto";
import { FindById } from "src/common/dto/findById.dto";
import { PaginationDto } from "src/common/dto/pagination.dto";
import { CreateReportedDto } from "src/presentation/dtos/ag_reported/create-reported.dto";
import { UpdateReportedDto } from "src/presentation/dtos/ag_reported/update-reported.dto";

export interface IReportedRepository {
    create(dto: CreateReportedDto, userId:number): Promise<AnswerQuery | null> ;
    update(
        id:number, 
        dto: UpdateReportedDto, 
        userId: number
    ): Promise<AnswerQuery> | null;
    delete(findById: FindById, userId:number): Promise<AnswerQuery | null>;
    list(): Promise<AnswerQuery>;
    findById(dto: FindById): Promise<AnswerQuery | null>;
    list_pagintation(paginationDto: PaginationDto): Promise<AnswerQuery | null>;
}