/* eslint-disable prettier/prettier */
import { CreateWaterUseCase } from './index.use-case';
import { IWaterRepository } from 'src/domain/ag_water/interface/water.interface';
import { CreateWaterDto } from 'src/presentation/dtos/ag_water/index.dto';

describe('CreateWaterUseCase', () => {
  let useCase: CreateWaterUseCase;
  let repository: IWaterRepository;

  beforeEach(() => {
    repository = {
      create: jest.fn(),
    } as any;

    useCase = new CreateWaterUseCase(repository);
  });

  it('should call repository.create with correct parameters', async () => {
    const dto: CreateWaterDto = {
      name: "Water",
      basic_coste: 123,
      height: 10,
      cohefficient_discharge:10
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro creado',
      data: [{
                id: 1,
                name: 'Water',
                basic_coste: 123,
                height: 10,
                cohefficient_discharge:10
            }],
            all: 1,
      };

    (repository.create as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto, userId);

    expect(repository.create).toHaveBeenCalledWith(dto, userId);
    expect(result).toEqual(expectedResult);
  });
});