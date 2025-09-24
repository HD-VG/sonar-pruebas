/* eslint-disable prettier/prettier */
import { Injectable} from '@nestjs/common';
import { ConfigurationTypeWork } from 'src/domain/ag_configuration_type_work/entities/configuration_type_work.entity';
import { Like, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateConfigurationTypeWorkDto, UpdateConfigurationTypeWorkDto } from 'src/presentation/dtos/ag_configuration_type_work/index.dto';
import { FindById, PaginationDto, AnswerQuery } from 'src/common/dto/index.dto';
import { IConfigurationTypeWorkRepository} from 'src/domain/ag_configuration_type_work/interface/configuration_type_work.interface'
import { ResponseMessages } from 'src/common/enum/answers.enum'

@Injectable()
export class ConfigurationTypeWorkRepository implements IConfigurationTypeWorkRepository{
    constructor(
        @InjectRepository(ConfigurationTypeWork)
        private readonly configurationTypeWorkRepository: Repository<ConfigurationTypeWork>,
    ) { }

    async create(createConfigurationTypeWorkDto: CreateConfigurationTypeWorkDto, userId: number): Promise<AnswerQuery> {
        try {
            const configuration = ConfigurationTypeWork.create(createConfigurationTypeWorkDto,userId)
            const data = await this.configurationTypeWorkRepository.save(configuration)
            if (data) {
                return { message: ResponseMessages.RECORD_CREATED, status: true, };
            } else { return { message: ResponseMessages.SERVER_ERROR, status: false, }; }
        } catch (error) {
            return { message: error.message, status: false, }
        }
    }

    async update(id: number, updateConfigurationTypeWorkDto: UpdateConfigurationTypeWorkDto,userId: number): Promise<AnswerQuery> {
        const find_configuration = await this.configurationTypeWorkRepository.findOneBy({ id });
        try {
            find_configuration.update(updateConfigurationTypeWorkDto, userId)
            const result = await this.configurationTypeWorkRepository.save(find_configuration);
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
            const data = await this.configurationTypeWorkRepository.findOneBy({ id });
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
            const data = await this.configurationTypeWorkRepository.findOneBy({ id })
            if (data) {
                const transform = data.delete(userId); 
                const result = await this.configurationTypeWorkRepository.save(transform);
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
            const [data, count] = await this.configurationTypeWorkRepository.findAndCount({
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
            const [data, count] = await this.configurationTypeWorkRepository.findAndCount({
                select: ["id", "name", "createAt"],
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
