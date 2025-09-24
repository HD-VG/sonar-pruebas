/* eslint-disable prettier/prettier */
import { AnswerQuery } from "src/common/dto/answer.dto";
import { FindById } from "src/common/dto/findById.dto";
import { CreateRegisterDto, 
    UpdateRegisterDto,  
    SnapshotDTO, 
    LetterDto } from "src/presentation/dtos/ag_register/index.dto";
export interface IRegisterRepository {
    create(dto: CreateRegisterDto, userId: number): Promise<AnswerQuery | null>;
    update(
        id: number,
        dto: UpdateRegisterDto,
        userId: number
    ): Promise<AnswerQuery | null>;
    delete(findById: FindById, userId: number): Promise<AnswerQuery | null>;
    list(): Promise<AnswerQuery>;
    findById(dto: FindById): Promise<AnswerQuery | null>;
    /////////////////////////////////////////////
    changeState(findById: FindById): Promise<AnswerQuery>
    getSnapshot(id: number): Promise<SnapshotDTO>
    printResumen(findById: FindById): Promise<AnswerQuery>
    sumAmountsByMonth()
    sumAmountByRegisterId(registerId: number): Promise<LetterDto>
    generateReportByMonthAndYear(month: number, year: number)
    printRegister(dto)
}