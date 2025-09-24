/* eslint-disable prettier/prettier */
import {
    FindById,
    PaginationDto,
    AnswerQuery
} from 'src/common/dto/index.dto';
import { CreateConfigurationTypeMachineDto, UpdateConfigurationTypeMachineDto } from 'src/presentation/dtos/ag_configuration_type_machine/index.dto';
export interface IConfigurationTypeMachineRepository {
    create(createConfigurationTypeMachineDto: CreateConfigurationTypeMachineDto, userId: number): Promise<AnswerQuery>
    update(id: number, updateConfigurationTypeMachineDto: UpdateConfigurationTypeMachineDto, userId:number): Promise<AnswerQuery>
    findOne(findById: FindById): Promise<AnswerQuery>
    delete(findById: FindById,userId : number): Promise<AnswerQuery>
    list(paginationDto: PaginationDto): Promise<AnswerQuery>
    findAllData()
}