/* eslint-disable prettier/prettier */
import { UpdateWaterUseCase } from './index.use-case';
import { IWaterRepository } from 'src/domain/ag_water/interface/water.interface';
import { UpdateWaterDto } from 'src/presentation/dtos/ag_water/index.dto';

describe('UpdateWaterUseCase', () => {
  let useCase: UpdateWaterUseCase;
  let repository: IWaterRepository;

  beforeEach(() => {
    repository = {
      update: jest.fn(),
    } as any;

    useCase = new UpdateWaterUseCase(repository);
  });

  it('should call repository.update with correct parameters', async () => {
    const id = 1;
    const dto: UpdateWaterDto = {
      id:1,
      name: 'WaterActualizado',
      basic_coste: 123,
      height: 10,
      cohefficient_discharge:10
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro Actualizado',
      data:[{
        id: 1,
        name: "WaterActualizado",
        basic_coste: 123,
        height: 10,
        cohefficient_discharge:10
      }]
    };

    (repository.update as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(id, dto, userId);

    expect(repository.update).toHaveBeenCalledWith(id, dto, userId);
    expect(result).toEqual(expectedResult);
  });
});