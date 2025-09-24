/* eslint-disable prettier/prettier */
import { DeleteReportedUseCase } from './index.use-case';
import { IReportedRepository } from 'src/domain/ag_reported/interface/reported-repository.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('DeleteReportedUseCase', () => {
    let useCase: DeleteReportedUseCase;
    let repository: IReportedRepository;

    beforeEach(() => {
        repository = {
        delete: jest.fn(),
        } as any;

        useCase = new DeleteReportedUseCase(repository);
    });

    it('should call repository.delete with correct parameters', async () => {
        const dto: FindById = {
        id: 1,
        };
        const userId = 1;
        const expectedResult = { status: true, message: 'Registro eliminado',
        data: [{
                    id: 1,
                    name: 'Reported',
                    lastname: "Lastname",
                    ci: "12345678",
                    phone: "123456789",
                    email: "email",
                    address: "Address",
                    code_reported: "codereportes"
                }],
                all: 1,
        };

        (repository.delete as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto, userId);

        expect(repository.delete).toHaveBeenCalledWith(dto, userId);
        expect(result).toEqual(expectedResult);
    });
});