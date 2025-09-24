/* eslint-disable prettier/prettier */
import {  Injectable } from '@nestjs/common';
import { ConfigurationTypeMaterial } from 'src/domain/ag_configuration_type_material/entities/configuration_type_material.entity';
import { Like, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateConfigurationTypeMaterialDto, UpdateConfigurationTypeMaterialDto } from 'src/presentation/dtos/ag_configuration_type_material/index.dto';
import { FindById, PaginationDto, AnswerQuery } from 'src/common/dto/index.dto';
import { IConfigurationTypeMaterialRepository } from 'src/domain/ag_configuration_type_material/interface/configuration_type_material.interface';
import { ConfigurationTypeMaterialService } from '../service/configuration_type_material.service';
import { ResponseMessages } from 'src/common/enum/answers.enum'
@Injectable()
export class ConfigurationTypeMaterialRepository implements IConfigurationTypeMaterialRepository{
    constructor(
        @InjectRepository(ConfigurationTypeMaterial)
        private readonly configurationTypeMaterialRepository: Repository<ConfigurationTypeMaterial>,
        private readonly configurationTypeMaterialService: ConfigurationTypeMaterialService//traemos el servicio,
    ) { }

    async create(createConfigurationTypeMaterialDto: CreateConfigurationTypeMaterialDto, userId: number): Promise<AnswerQuery> {
        try {
            const register = await this.configurationTypeMaterialService.ValidationRegister(createConfigurationTypeMaterialDto.register_id);
            const calculation = this.configurationTypeMaterialService.calculation(createConfigurationTypeMaterialDto);
            const calculationPrecision = this.configurationTypeMaterialService.calculationPrecision(createConfigurationTypeMaterialDto, calculation);
            const configuration = ConfigurationTypeMaterial.create(calculationPrecision,register,userId)
            const data = await this.configurationTypeMaterialRepository.save(configuration)
            if (data) {
                return { message: ResponseMessages.RECORD_CREATED, status: true, };
            } else { return { message: ResponseMessages.SERVER_ERROR, status: false, }; }
        } catch (error) {
            return { status: false, message: error.message || error };
        }
    }

    async update(id: number,dto: UpdateConfigurationTypeMaterialDto, userId:number): Promise<AnswerQuery> {
        const find_configuration = await this.configurationTypeMaterialRepository.findOneBy({id})
        const register = await this.configurationTypeMaterialService.ValidationRegister(dto.register_id);
        try {
            find_configuration.update(dto,register, userId)
            const result = await this.configurationTypeMaterialRepository.save(find_configuration);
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
            const data = await this.configurationTypeMaterialRepository.findOneBy({ id });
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

    async delete(findById: FindById, userId : number): Promise<AnswerQuery> {
        try {
            const { id } = findById
            const data = await this.configurationTypeMaterialRepository.findOneBy({ id })
            if (data) {
                const transform = data.delete(userId); 
                const result = await this.configurationTypeMaterialRepository.save(transform);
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
            const [data, count] = await this.configurationTypeMaterialRepository.findAndCount({
                select: ["id", "name", "createAt","level"],
                where: [
                    { name: Like(`%${parameter}%`), deleteAt: null },
                ],
                relations: ["register"],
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
            const [data, count] = await this.configurationTypeMaterialRepository.findAndCount({
                select: ["id", "name", "createAt"],
                where: [{ deleteAt: null },],
                order: { createAt: 'DESC' },
                relations: ["register"],
            })
            const transform = data.map(config => config.getResponse());
        if (data) {
                return { message: ResponseMessages.RECORDS_FOUND, status: true, data: transform, all: count, };
            } else { return { message: ResponseMessages.NO_RECORDS_FOUND, status: false, }; }
        } catch (error) {
            return { message: error.message, status: false, }
        }
    }
    async findByIdDataApi(id:number): Promise<AnswerQuery> {
        try {
            const getMaterialsByIdApi = await this.configurationTypeMaterialService.getMaterialsByIdApi(id);
            const data = getMaterialsByIdApi;
            return { status: true, message: ResponseMessages.RECORDS_FOUND, data };
        } catch (error) {
            return { status: false, message: error.message || error };
        }
    }
    async findAllDataApi(): Promise<AnswerQuery> {
        try {
            const getMaterialsApi = await this.configurationTypeMaterialService.getMaterialsApi();
            const data = getMaterialsApi;
            return { status: true, message: ResponseMessages.RECORDS_FOUND, data };
        } catch (error) {
            return { status: false, message: error.message || error };
        }
    }
}
