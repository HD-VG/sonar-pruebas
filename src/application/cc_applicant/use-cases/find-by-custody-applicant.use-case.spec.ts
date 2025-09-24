/* eslint-disable prettier/prettier */
import { ListApplicantUseCase } from './list-applicant.use-case';
import { IApplicantRepository } from 'src/domain/cc_applicant/interface/applicant.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('ListApplicantUseCase', () => {
    let useCase: ListApplicantUseCase;
    let repository: IApplicantRepository;

    beforeEach(() => {
        repository = {
            list: jest.fn(),
        } as any;

        useCase = new ListApplicantUseCase(repository);
    });

    it('should call repository.list with correct FindById', async () => {
        const dto: FindById = { id: 5 };
        const expectedResult = {
            status: true,
            message: 'Registros encontrados',
            data: [{
                id: 1,
                entity_name: 'ELAPAS',
                location: 'Lima',
                phone: '123456789',
                reference_person: 'Juan Perez',
            }],
            all: 1,
        };

        (repository.list as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto);

        expect(repository.list).toHaveBeenCalledWith(dto);
        expect(result).toEqual(expectedResult);
    });
});