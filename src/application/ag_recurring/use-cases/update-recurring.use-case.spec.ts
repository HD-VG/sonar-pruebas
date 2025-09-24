/* eslint-disable prettier/prettier */
import { UpdateRecurringUseCase } from './index.use-case';
import { IRecurringRepository } from 'src/domain/ag_recurring/interface/recurring.interface';
import { UpdateRecurringDto } from 'src/presentation/dtos/ag_recurring/index.dto';

describe('UpdateRecurringUseCase', () => {
  let useCase: UpdateRecurringUseCase;
  let repository: IRecurringRepository;

  beforeEach(() => {
    repository = {
      update: jest.fn(),
    } as any;

    useCase = new UpdateRecurringUseCase(repository);
  });

  it('should call repository.update with correct parameters', async () => {
    const id = 1;
    const dto: UpdateRecurringDto = {
      name: 'RecurringActualizado',
      basic_coste: 123
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro Actualizado',
      data:[{
        id: 1,
        name: "RecurringActualizado",
        basic_coste: 123
      }]
    };

    (repository.update as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(id, dto, userId);

    expect(repository.update).toHaveBeenCalledWith(id, dto, userId);
    expect(result).toEqual(expectedResult);
  });
});