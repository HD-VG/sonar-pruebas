/* eslint-disable prettier/prettier */
import { SumAmountByRegisterIdRegisterUseCase } from './index-register.use-case';
import { IRegisterRepository } from 'src/domain/ag_register/interface/register-repository.interface';


describe('SumAmountByRegisterIdRegisterUseCase', () => {
    let useCase: SumAmountByRegisterIdRegisterUseCase;
    let repository: IRegisterRepository;

    beforeEach(() => {
        repository = {
        sumAmountByRegisterId: jest.fn(),
        } as any;

        useCase = new SumAmountByRegisterIdRegisterUseCase(repository);
    });

    it('should call repository.sumAmountByRegisterId with correct parameters', async () => {
    const registerId: number = 1;
    const expectedResult = { status: true, message: 'Registro encontrado',
        data: [{
            registerId: 1,
            reporterName: "MATIAS",
            reporterLastname: "DAZA BARRON",
            reportedName: "MATIAS",
            reportedLastname: "DAZA BARRON",
            date: "2025-08-27T04:00:00.000Z",
            time: "08:30:00",
            code: "ABC123",
            cite: 456,
            code_reporter: "123",
            perforation: "Perforación principal",
            drill_hole: 5,
            direction: "Av. Siempre Viva 123",
            reason: "actualizado",
            dagmes_name: "",
            carCoste: 765,
            costerMaterials: 0,
            workersCoste: null,
            utilsCoste: 0,
            machineCoste: 0,
            recurringCoste: 45,
            waterCoste: 915.4,
            totalDamageCost: null
        }
        ],
            all: 1,
    };

    (repository.sumAmountByRegisterId as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(registerId);

    expect(repository.sumAmountByRegisterId).toHaveBeenCalledWith(registerId);
    expect(result).toEqual(expectedResult);
    });
});