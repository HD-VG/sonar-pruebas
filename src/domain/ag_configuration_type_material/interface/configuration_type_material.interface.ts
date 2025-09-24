/* eslint-disable prettier/prettier */
import {
    FindById,
    PaginationDto,
    AnswerQuery
} from 'src/common/dto/index.dto';
import { CreateConfigurationTypeMaterialDto, UpdateConfigurationTypeMaterialDto } from 'src/presentation/dtos/ag_configuration_type_material/index.dto';
export interface IConfigurationTypeMaterialRepository {
    create(createConfigurationTypeMaterialDto: CreateConfigurationTypeMaterialDto, userId: number): Promise<AnswerQuery>
    update(id: number, updateConfigurationTypeMaterialDto: UpdateConfigurationTypeMaterialDto, userId:number): Promise<AnswerQuery>
    findOne(findById: FindById): Promise<AnswerQuery>
    delete(findById: FindById,userId : number): Promise<AnswerQuery>
    list(paginationDto: PaginationDto): Promise<AnswerQuery>
    findAllData()
    findAllDataApi()
    findByIdDataApi(id:number)
}