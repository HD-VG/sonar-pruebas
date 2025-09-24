/* eslint-disable prettier/prettier */
import {
    FindById,
    PaginationDto,
    AnswerQuery
} from 'src/common/dto/index.dto';
import { CreateRecurringDto, UpdateRecurringDto } from 'src/presentation/dtos/ag_recurring/index.dto';
export interface IRecurringRepository {
    create(createConfigurationTypeDagmeDto: CreateRecurringDto, user_id: number): Promise<AnswerQuery>
    update(id: number, updateConfigurationTypeDagmeDto: UpdateRecurringDto,userId: number): Promise<AnswerQuery>
    findOne(findById: FindById): Promise<AnswerQuery>
    delete(findById: FindById,userId: number): Promise<AnswerQuery>
    list(paginationDto: PaginationDto): Promise<AnswerQuery>
    findAllData()
}