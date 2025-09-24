/* eslint-disable prettier/prettier */
import { FindByIdReporterUseCase } from './index.use.case';
import { IReporterRepository } from 'src/domain/ag_reporter/interface/reporter-repository.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('FindByIdReporterUseCase', () => {
    let useCase: FindByIdReporterUseCase;
    let repository: IReporterRepository;

    beforeEach(() => {
        repository = {
        findById: jest.fn(),
        } as any;

        useCase = new FindByIdReporterUseCase(repository);
    });

    it('should call repository.findById with correct parameters', async () => {
        const dto: FindById = {
            id: 1,
            };
        const expectedResult = { status: true, message: 'Registro encontrado',
        data: [{
                    id: 1,
                    name: "Reporter",
                    basic_coste: 123
                }],
                all: 1,
        };

        (repository.findById as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto);

        expect(repository.findById).toHaveBeenCalledWith(dto);
        expect(result).toEqual(expectedResult);
    });
});