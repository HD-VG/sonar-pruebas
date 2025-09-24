/* eslint-disable prettier/prettier */
import { PrintRegisterUseCase } from './index-register.use-case';
import { IRegisterRepository } from 'src/domain/ag_register/interface/register-repository.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('PrintRegisterUseCase', () => {
    let useCase: PrintRegisterUseCase;
    let repository: IRegisterRepository;

    beforeEach(() => {
        repository = {
        printRegister: jest.fn(),
        } as any;

        useCase = new PrintRegisterUseCase(repository);
    });

    it('should call repository.printRegister with correct parameters', async () => {
        const dto: FindById = {
            id: 1,
            };
        const expectedResult = { status: true, message: 'Registro encontrado',
        data: {
                formattedData: [
                {
                    id: 2,
                    reported_name: "MATIAS",
                    reported_lastname: "DAZA BARRON",
                    reported_ci: "13326396",
                    reported_phone: "69613005",
                    address: "Av. Siempre Viva 123",
                    date: "2025-08-27T04:00:00.000Z",
                    reason: "actualizado",
                    machineCost: 10,
                    utilCost: 10,
                    materialCost: 10,
                    carCost: 10,
                    assignmentUserCost: 10,
                    costeWater: 915.3815594397258,
                    registerTotalCost: 960.3815594397258,
                    coste_reccurring: 45
                }
                ],
                totalCost: 960.3815594397258
            },
                all: 1,
        };

        (repository.printRegister as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto);

        expect(repository.printRegister).toHaveBeenCalledWith(dto);
        expect(result).toEqual(expectedResult);
    });
});