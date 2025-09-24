/* eslint-disable prettier/prettier */
import { DeleteRegisterUseCase } from './index-register.use-case';
import { IRegisterRepository } from 'src/domain/ag_register/interface/register-repository.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('DeleteRegisterUseCase', () => {
    let useCase: DeleteRegisterUseCase;
    let repository: IRegisterRepository;

    beforeEach(() => {
        repository = {
        delete: jest.fn(),
        } as any;

        useCase = new DeleteRegisterUseCase(repository);
    });

    it('should call repository.delete with correct parameters', async () => {
        const dto: FindById = {
        id: 1,
        };
        const userId = 1;
        const expectedResult = { status: true, message: 'Registro eliminado',
        data: [{
            id: 1,
            reporter: 1,
            reported: 2,
            reason: "Reporte de actividad en terreno",
            address_dagme: "Av. Bolívar 123, Sucre",
            date_dagme: "2025-09-09",
            time_start: "08:30:00",
            time_water: "09:00:00",
            perforation: "Perforación inicial de pozo",
            code: "DAGME-001",
            cite: 1001,
            time_init: "10:00:00",
            time_end: "15:30:00",
            drill_hole: 3,
            user_id: 5,
            configurationTypeMachines: [
                { id: 6 },
                { id: 7 },
                { id: 2 },
                { id: 3 }
            ],
            configurationTypeDagmes: [
                { id: 7 },
                { id: 8 }
            ],
            configurationTypeWorks: [
                { id: 7 },
                { id: 8 }
            ],
            configurationUtil: [
                { id: 7 },
                { id: 8 }
            ],
            assignment_user: [
                { id: 7 },
                { id: 8 }
            ],
            workerAssigment: [
                { id: 7 },
                { id: 8 }
            ]
        }],
        all: 1,
        };

        (repository.delete as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto, userId);

        expect(repository.delete).toHaveBeenCalledWith(dto, userId);
        expect(result).toEqual(expectedResult);
    });
});