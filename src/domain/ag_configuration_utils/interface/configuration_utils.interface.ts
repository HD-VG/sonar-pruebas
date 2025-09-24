/* eslint-disable prettier/prettier */
import {
    FindById,
    PaginationDto,
    AnswerQuery
} from 'src/common/dto/index.dto';
import { CreateConfigurationUtilDto, UpdateConfigurationUtilDto } from 'src/presentation/dtos/ag_configuration_utils/index.dto';
export interface IConfigurationUtilRepository {
    create(createConfigurationTypeWorkDto: CreateConfigurationUtilDto, user_id: number): Promise<AnswerQuery>
    update(id: number, updateConfigurationTypeWorkDto: UpdateConfigurationUtilDto, user_id: number): Promise<AnswerQuery>
    findOne(findById: FindById): Promise<AnswerQuery>
    delete(findById: FindById,user_id: number): Promise<AnswerQuery>
    list(paginationDto: PaginationDto): Promise<AnswerQuery>
    findAllData();
}