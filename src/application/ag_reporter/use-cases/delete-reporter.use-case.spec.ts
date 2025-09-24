/* eslint-disable prettier/prettier */
import { DeleteReporterUseCase } from './index.use.case';
import { IReporterRepository } from 'src/domain/ag_reporter/interface/reporter-repository.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('DeleteReporterUseCase', () => {
    let useCase: DeleteReporterUseCase;
    let repository: IReporterRepository;

    beforeEach(() => {
        repository = {
        delete: jest.fn(),
        } as any;

        useCase = new DeleteReporterUseCase(repository);
    });

    it('should call repository.delete with correct parameters', async () => {
        const dto: FindById = {
        id: 1,
        };
        const userId = 1;
        const expectedResult = { status: true, message: 'Registro eliminado',
        data: [{
                    id: 1,
                    name: 'Reporter',
                    lastname: "Lastname",
                    ci: "12345678",
                    phone: "123456789",
                    email: "email",
                    address: "Address",
                    code_reporter: "codereportes"
                }],
                all: 1,
        };

        (repository.delete as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto, userId);

        expect(repository.delete).toHaveBeenCalledWith(dto, userId);
        expect(result).toEqual(expectedResult);
    });
});