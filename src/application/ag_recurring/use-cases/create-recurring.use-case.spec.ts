/* eslint-disable prettier/prettier */
import { CreateRecurringUseCase } from './index.use-case';
import { IRecurringRepository } from 'src/domain/ag_recurring/interface/recurring.interface';
import { CreateRecurringDto } from 'src/presentation/dtos/ag_recurring/index.dto';

describe('CreateRecurringUseCase', () => {
  let useCase: CreateRecurringUseCase;
  let repository: IRecurringRepository;

  beforeEach(() => {
    repository = {
      create: jest.fn(),
    } as any;

    useCase = new CreateRecurringUseCase(repository);
  });

  it('should call repository.create with correct parameters', async () => {
    const dto: CreateRecurringDto = {
      name: "recurring",
      basic_coste: 123
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro creado',
      data: [{
                id: 1,
                name: 'recurring',
                basic_coste: 123
            }],
            all: 1,
      };

    (repository.create as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto, userId);

    expect(repository.create).toHaveBeenCalledWith(dto, userId);
    expect(result).toEqual(expectedResult);
  });
});