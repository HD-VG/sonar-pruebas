/* eslint-disable prettier/prettier */
import {
    FindById,
    PaginationDto,
    AnswerQuery
} from 'src/common/dto/index.dto';
import { CreateConfigurationCarDto, UpdateConfigurationCarDto } from 'src/presentation/dtos/ag_configuration_cars/index_configuration_cars.dto';
export interface IConfigurationCarsRepository {
    create(createConfigurationCarDto: CreateConfigurationCarDto, user_id: number): Promise<AnswerQuery>
    update(id: number, updateConfigurationCarDto: UpdateConfigurationCarDto,userId: number): Promise<AnswerQuery>
    findOneById(findById: FindById)
    findOne(findById: FindById): Promise<AnswerQuery>
    delete(findById: FindById,userId: number): Promise<AnswerQuery>
    list(paginationDto: PaginationDto): Promise<AnswerQuery>
    findAllData()
    findAllDataApi()
    findByIdDataApi(id:number)
}