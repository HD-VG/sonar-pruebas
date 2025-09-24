/* eslint-disable prettier/prettier */
import { ChangeStateRegisterUseCase } from './index-register.use-case';
import { IRegisterRepository } from 'src/domain/ag_register/interface/register-repository.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('ChangeStateRegisterUseCase', () => {
    let useCase: ChangeStateRegisterUseCase;
    let repository: IRegisterRepository;

    beforeEach(() => {
        repository = {
        changeState: jest.fn(),
        } as any;

        useCase = new ChangeStateRegisterUseCase(repository);
    });

    it('should call repository.changeState with correct parameters', async () => {
        const dto: FindById = {
            id: 1,
            };
        const expectedResult = { status: true, message: 'Registro cambiado de estado',
        data: [{
                    id: 1,
                    state: true
                }],
                all: 1,
        };

        (repository.changeState as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto);

        expect(repository.changeState).toHaveBeenCalledWith(dto);
        expect(result).toEqual(expectedResult);
    });
});