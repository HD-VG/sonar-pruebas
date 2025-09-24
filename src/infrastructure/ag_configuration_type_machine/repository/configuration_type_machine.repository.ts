/* eslint-disable prettier/prettier */
import { Injectable} from '@nestjs/common';
import { ResponseMessages } from 'src/common/enum/answers.enum'
import { ConfigurationTypeMachine } from 'src/domain/ag_configuration_type_machine/entities/configuration_type_machine.entity';
import { Like, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateConfigurationTypeMachineDto, UpdateConfigurationTypeMachineDto } from 'src/presentation/dtos/ag_configuration_type_machine/index.dto';
import { FindById, PaginationDto, AnswerQuery } from 'src/common/dto/index.dto';
import { IConfigurationTypeMachineRepository } from  'src/domain/ag_configuration_type_machine/interface/configuration_type_machine.interface'
@Injectable()
export class ConfigurationTypeMachineRepository implements IConfigurationTypeMachineRepository{
    constructor(
        @InjectRepository(ConfigurationTypeMachine)
        private readonly configurationTypeMachineRepository: Repository<ConfigurationTypeMachine>,
    ) { }
    async create(createConfigurationTypeMachineDto: CreateConfigurationTypeMachineDto, userId: number): Promise<AnswerQuery> {
        try {
            const configuration = ConfigurationTypeMachine.create(createConfigurationTypeMachineDto,userId)
            const data = await this.configurationTypeMachineRepository.save(configuration)
            if (data) {
                return { message: ResponseMessages.RECORD_CREATED, status: true, };
            } else { return { message: ResponseMessages.SERVER_ERROR, status: false, }; }
        } catch (error) {
            return { message: error.message, status: false, }
        }
    }

    async update(id: number, updateConfigurationTypeMachineDto: UpdateConfigurationTypeMachineDto,userId: number): Promise<AnswerQuery> {
        const find_configuration = await this.configurationTypeMachineRepository.findOneBy({ id });
        try {
            find_configuration.update(updateConfigurationTypeMachineDto, userId)
            const result = await this.configurationTypeMachineRepository.save(find_configuration);
            if (result) {
                return { status: true, message: ResponseMessages.RECORD_MODIFIED, };
            } else { return { status: false, message: ResponseMessages.SERVER_ERROR, }; }
        } catch (error) {
            return { message: error.message, status: false, }
        }
    }

    async findOne(findById: FindById): Promise<AnswerQuery> {
        try {
            const { id } = findById;
            const data = await this.configurationTypeMachineRepository.findOneBy({ id });
            if (data) {
                const transform = data.getResponse(); 
                return { status: true, message: ResponseMessages.RECORDS_FOUND, data: transform, }
            } else {
                return { status: true, message: ResponseMessages.NO_RECORDS_FOUND, };
            }
        } catch (error) {
            return { status: false, message: error.message }
        }
    }

    async delete(findById: FindById,userId: number): Promise<AnswerQuery> {
        try {
            const { id } = findById
            const data = await this.configurationTypeMachineRepository.findOneBy({ id })
            if (data) {
                const transform = data.delete(userId); 
                const result = await this.configurationTypeMachineRepository.save(transform);
                return { status: true, message: ResponseMessages.RECORD_DELETED, data: result, }
            } else {
                return { status: true, message: ResponseMessages.RECORDS_DELETE, };
            }
        } catch (error) {
            return { status: false, message: error.message }
        }
    }

    async list(paginationDto: PaginationDto): Promise<AnswerQuery> {
        try {
            const { limit = 5, offset = 0, parameter = '' } = paginationDto;
            const [data, count] = await this.configurationTypeMachineRepository.findAndCount({
                select: ["id", "name", "createAt"],
                where: [
                    { name: Like(`%${parameter}%`), deleteAt: null },
                ],
                order: { createAt: 'DESC' },
                take: limit,
                skip: offset,
            })
            const transform = data.map(config => config.getResponse());
        if (data) {
                return { message: ResponseMessages.RECORDS_FOUND, status: true, data: transform, all: count, };
            } else { return { message: ResponseMessages.NO_RECORDS_FOUND, status: false, }; }
       
        } catch (error) {
            return { message: error.message, status: false, }
        }
    }

    async findAllData() {
        try {
            const [data, count] = await this.configurationTypeMachineRepository.findAndCount({
                select: ["id", "name","basic_coste","basic_coste_hour","basic_coste_year", "createAt"],
                where: [{ deleteAt: null },],
                order: { createAt: 'DESC' },
            })
            const transform = data.map(config => config.getResponse());
        if (data) {
                return { message: ResponseMessages.RECORDS_FOUND, status: true, data: transform, all: count, };
            } else { return { message: ResponseMessages.NO_RECORDS_FOUND, status: false, }; }
        } catch (error) {
            return { message: error.message, status: false, }
        }
    }
}
