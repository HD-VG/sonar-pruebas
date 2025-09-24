/* eslint-disable prettier/prettier */
import { FindByConfigurationTypeDagmeUseCase } from './index.use-case';
import { IConfigurationTypeDagmeRepository } from 'src/domain/ag_configuration_type_dagme/interface/configuration_type_dagme.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('FindByConfigurationTypeDagmeUseCase', () => {
  let useCase: FindByConfigurationTypeDagmeUseCase;
  let repository: IConfigurationTypeDagmeRepository;

  beforeEach(() => {
    repository = {
      findOne: jest.fn(),
    } as any;

    useCase = new FindByConfigurationTypeDagmeUseCase(repository);
  });

  it('should call repository.findOne with correct parameters', async () => {
    const dto: FindById = {
          id: 1,
        };
    const expectedResult = { status: true, message: 'Registro encontrado',
      data: [{
                id: 1,
                name: "dagme",
            }],
            all: 1,
    };

    (repository.findOne as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto);

    expect(repository.findOne).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expectedResult);
  });
});