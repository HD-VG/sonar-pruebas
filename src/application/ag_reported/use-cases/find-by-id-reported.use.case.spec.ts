/* eslint-disable prettier/prettier */
import { FindByIdReportedUseCase } from './index.use-case';
import { IReportedRepository } from 'src/domain/ag_reported/interface/reported-repository.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('FindByIdReportedUseCase', () => {
    let useCase: FindByIdReportedUseCase;
    let repository: IReportedRepository;

    beforeEach(() => {
        repository = {
        findById: jest.fn(),
        } as any;

        useCase = new FindByIdReportedUseCase(repository);
    });

    it('should call repository.findById with correct parameters', async () => {
        const dto: FindById = {
            id: 1,
            };
        const expectedResult = { status: true, message: 'Registro encontrado',
        data: [{
                    id: 1,
                    name: "Reported",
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