/* eslint-disable prettier/prettier */

import { Injectable, } from '@nestjs/common';
import { Reporter } from 'src/domain/ag_reporter/entities/reporter.entity';
import { IsNull, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateReporterDto, UpdateReporterDto } from 'src/presentation/dtos/ag_reporter/index.dto';
import { AnswerQuery, FindById } from 'src/common/dto/index.dto';
import { ResponseMessages } from 'src/common/enum/answers.enum';
@Injectable()
export class ReporterRepository {
    constructor(
        @InjectRepository(Reporter)
        private readonly reporterRepository: Repository<Reporter>,
    ) { }

    async create(dto: CreateReporterDto, user: number): Promise<AnswerQuery> {
        try {
            const newreporter = Reporter.create(dto, user);
            await this.reporterRepository.save(newreporter);
            return { status: true, message: ResponseMessages.RECORD_CREATED };
        } catch (error) {
            return { status: false, message: error.message || error };
        }
    }
    async list(): Promise<AnswerQuery> {
        try {
            const [data, count] = await this.reporterRepository.findAndCount({
                where: { deleteAt: IsNull() },
                order: { createAt: 'desc' }
            });
            const transformer = data.map((d) => d.list());
            if (count === 0) {
                return { status: false, message: ResponseMessages.NO_RECORDS_FOUND };
            }
            return {
                status: true,
                message: ResponseMessages.RECORDS_FOUND,
                data: transformer,
                total: count
            };
        } catch (error) {
            return { status: false, message: error.message || error };
        }
    }

    async findById(dto: FindById): Promise<AnswerQuery> {
        try {
            const reporter = await this.reporterRepository.findOneBy({
                id: dto.id,
                deleteAt: IsNull(),
            });
            if (!reporter) {
                return { status: false, message: ResponseMessages.NO_RECORDS_FOUND };
            }
            return {
                status: true,
                message: ResponseMessages.RECORDS_FOUND,
                data: reporter,
            }
        } catch (error) {
            return { status: false, message: error.message || error };
        }
    }

    async update(
        id: number,
        dto: UpdateReporterDto,
        user: number,
    ): Promise<AnswerQuery> {
        try {
            const data = await this.reporterRepository.findOneOrFail({
                where: { id },
            });
            data.update(dto, user);
            await this.reporterRepository.save(data);
            return { status: true, message: ResponseMessages.RECORD_MODIFIED }
        } catch (error) {
            return { status: false, message: error.message || error };
        }
    }
    async delete(findById: FindById, user: number): Promise<AnswerQuery> | null {
        try {
            const data = await this.reporterRepository.findOneBy({
                id: findById.id,
            });
            data.delete(user);
            await this.reporterRepository.save(data);
            return { status: true, message: ResponseMessages.RECORD_DELETED };
        } catch (error) {
            return { status: false, message: error.message || error };
        }
    }
}