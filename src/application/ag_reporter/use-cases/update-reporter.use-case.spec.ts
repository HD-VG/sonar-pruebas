/* eslint-disable prettier/prettier */
import { UpdateReporterUseCase } from './index.use.case';
import { IReporterRepository } from 'src/domain/ag_reporter/interface/reporter-repository.interface';
import { UpdateReporterDto } from 'src/presentation/dtos/ag_reporter/index.dto';

describe('UpdateReporterUseCase', () => {
    let useCase: UpdateReporterUseCase;
    let repository: IReporterRepository;

    beforeEach(() => {
        repository = {
        update: jest.fn(),
        } as any;

        useCase = new UpdateReporterUseCase(repository);
    });

    it('should call repository.update with correct parameters', async () => {
        const id = 1;
        const dto: UpdateReporterDto = {
        name: 'ReporterActualizado',
        lastname: "Lastname",
        ci: "12345678",
        phone: "123456789",
        email: "email",
        address: "Address",
        code_reporter: "codereportes"
        };
        const userId = 1;
        const expectedResult = { status: true, message: 'Registro Actualizado',
        data:[{
            id: 1,
            name: "ReporterActualizado",
            basic_coste: 123,
            lastname: "Lastname",
            ci: "12345678",
            phone: "123456789",
            email: "email",
            address: "Address",
            code_reporter: "codereportes"
        }]
        };

        (repository.update as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(id, dto, userId);

        expect(repository.update).toHaveBeenCalledWith(id, dto, userId);
        expect(result).toEqual(expectedResult);
    });
});