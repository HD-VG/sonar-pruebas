/* eslint-disable prettier/prettier */
import { UpdateReportedUseCase } from './index.use-case';
import { IReportedRepository } from 'src/domain/ag_reported/interface/reported-repository.interface';
import { UpdateReportedDto } from 'src/presentation/dtos/ag_reported/index-reported.dto';

describe('UpdateReportedUseCase', () => {
    let useCase: UpdateReportedUseCase;
    let repository: IReportedRepository;

    beforeEach(() => {
        repository = {
        update: jest.fn(),
        } as any;

        useCase = new UpdateReportedUseCase(repository);
    });

    it('should call repository.update with correct parameters', async () => {
        const id = 1;
        const dto: UpdateReportedDto = {
        name: 'ReportedActualizado',
        lastname: "Lastname",
        ci: "12345678",
        phone: "123456789",
        email: "email",
        address: "Address",
        };
        const userId = 1;
        const expectedResult = { status: true, message: 'Registro Actualizado',
        data:[{
            id: 1,
            name: "ReportedActualizado",
            basic_coste: 123,
            lastname: "Lastname",
            ci: "12345678",
            phone: "123456789",
            email: "email",
            address: "Address",
        }]
        };

        (repository.update as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(id, dto, userId);

        expect(repository.update).toHaveBeenCalledWith(id, dto, userId);
        expect(result).toEqual(expectedResult);
    });
});