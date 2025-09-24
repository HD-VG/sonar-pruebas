/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { ResponseMessages } from 'src/common/enum/answers.enum'
import { Recurring } from 'src/domain/ag_recurring/entities/recurring.entity';
import { Like, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateRecurringDto, UpdateRecurringDto } from 'src/presentation/dtos/ag_recurring/index.dto';
import { FindById, PaginationDto, AnswerQuery } from 'src/common/dto/index.dto';
import {IRecurringRepository} from 'src/domain/ag_recurring/interface/recurring.interface'
@Injectable()
export class RecurringRepository implements IRecurringRepository {
    constructor(
        @InjectRepository(Recurring)
        private readonly recurringRepository: Repository<Recurring>,
    ) { }

    async create(createRecurringDto: CreateRecurringDto, userId: number): Promise<AnswerQuery> {
        try {
            const configuration = Recurring.create(createRecurringDto,userId)
            const data = await this.recurringRepository.save(configuration)
            if (data) {
                return { message: ResponseMessages.RECORD_CREATED, status: true, };
            } else { return { message: ResponseMessages.SERVER_ERROR, status: false, }; }
        } catch (error) {
            return { message: error.message, status: false, }
        }
    }

    async update(id: number, updateRecurringDto: UpdateRecurringDto,userId: number): Promise<AnswerQuery> {
        const find_configuration = await this.recurringRepository.findOneBy({ id });
        try {
            find_configuration.update(updateRecurringDto, userId)
            const result = await this.recurringRepository.save(find_configuration);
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
            const data = await this.recurringRepository.findOneBy({ id });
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
            const data = await this.recurringRepository.findOneBy({ id })
            if (data) {
                const transform = data.delete(userId); 
                const result = await this.recurringRepository.save(transform);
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
            const [data, count] = await this.recurringRepository.findAndCount({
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
            const [data, count] = await this.recurringRepository.findAndCount({
                select: ["id", "name","basic_coste", "createAt"],
                where: [{ deleteAt: null },],
                order: { createAt: 'DESC' },
                //relations: ["ConfigurationsTypeDagme"]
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
