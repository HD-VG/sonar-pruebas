/* eslint-disable prettier/prettier */
import {
    FindById,
    PaginationDto,
    AnswerQuery
} from 'src/common/dto/index.dto';
import { CreateConfigurationTypeDagmeDto, UpdateConfigurationTypeDagmeDto } from 'src/presentation/dtos/ag_configuration_type_dagme/index.dto';
export interface IConfigurationTypeDagmeRepository {
    create(createConfigurationTypeDagmeDto: CreateConfigurationTypeDagmeDto, user_id: number): Promise<AnswerQuery>
    update(id: number, updateConfigurationTypeDagmeDto: UpdateConfigurationTypeDagmeDto,userId: number): Promise<AnswerQuery>
    findOne(findById: FindById): Promise<AnswerQuery>
    delete(findById: FindById,userId: number): Promise<AnswerQuery>
    list(paginationDto: PaginationDto): Promise<AnswerQuery>
    findAllData()
    //corregido
}