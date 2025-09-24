/* eslint-disable prettier/prettier */
import {
    FindById,
    PaginationDto,
    AnswerQuery
} from 'src/common/dto/index.dto';
import { CreateConfigurationTypeWorkDto, UpdateConfigurationTypeWorkDto } from 'src/presentation/dtos/ag_configuration_type_work/index.dto';
export interface IConfigurationTypeWorkRepository {
    create(createConfigurationTypeWorkDto: CreateConfigurationTypeWorkDto, user_id: number): Promise<AnswerQuery>
    update(id: number, updateConfigurationTypeWorkDto: UpdateConfigurationTypeWorkDto, user_id: number): Promise<AnswerQuery>
    findOne(findById: FindById): Promise<AnswerQuery>
    delete(findById: FindById,user_id: number): Promise<AnswerQuery>
    list(paginationDto: PaginationDto): Promise<AnswerQuery>
    findAllData();
}