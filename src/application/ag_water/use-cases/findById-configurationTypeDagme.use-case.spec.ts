/* eslint-disable prettier/prettier */
import { FindByWaterUseCase } from './index.use-case';
import { IWaterRepository } from 'src/domain/ag_water/interface/water.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('FindByWaterUseCase', () => {
  let useCase: FindByWaterUseCase;
  let repository: IWaterRepository;

  beforeEach(() => {
    repository = {
      findOne: jest.fn(),
    } as any;

    useCase = new FindByWaterUseCase(repository);
  });

  it('should call repository.findOne with correct parameters', async () => {
    const dto: FindById = {
          id: 1,
        };
    const expectedResult = { status: true, message: 'Registro encontrado',
      data: [{
                id: 1,
                name: "Water",
                basic_coste: 123,
                height: 10,
                cohefficient_discharge:10
            }],
            all: 1,
    };

    (repository.findOne as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto);

    expect(repository.findOne).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expectedResult);
  });
});