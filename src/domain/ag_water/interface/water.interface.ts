/* eslint-disable prettier/prettier */
import {
    FindById,
    PaginationDto,
    AnswerQuery
} from 'src/common/dto/index.dto';
import { CreateWaterDto, UpdateWaterDto } from 'src/presentation/dtos/ag_water/index.dto';
export interface IWaterRepository {
    create(createWaterDto: CreateWaterDto, user_id: number): Promise<AnswerQuery>
    update(id: number, updateWaterDto: UpdateWaterDto,userId: number): Promise<AnswerQuery>
    findOne(findById: FindById): Promise<AnswerQuery>
    delete(findById: FindById,userId: number): Promise<AnswerQuery>
    list(paginationDto: PaginationDto): Promise<AnswerQuery>
    findAllData()
}