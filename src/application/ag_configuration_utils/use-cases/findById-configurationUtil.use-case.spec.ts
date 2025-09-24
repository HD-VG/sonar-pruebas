/* eslint-disable prettier/prettier */
import { FindByConfigurationUtilUseCase } from './index.use-case';
import { IConfigurationUtilRepository } from 'src/domain/ag_configuration_utils/interface/configuration_utils.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('FindByConfigurationUtilUseCase', () => {
  let useCase: FindByConfigurationUtilUseCase;
  let repository: IConfigurationUtilRepository;

  beforeEach(() => {
    repository = {
      findOne: jest.fn(),
    } as any;

    useCase = new FindByConfigurationUtilUseCase(repository);
  });

  it('should call repository.findOne with correct parameters', async () => {
    const dto: FindById = {
          id: 1,
        };
    const expectedResult = { status: true, message: 'Registro encontrado',
      data: [{
                id: 1,
                name: "Utils",
            }],
            all: 1,
    };

    (repository.findOne as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto);

    expect(repository.findOne).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expectedResult);
  });
});