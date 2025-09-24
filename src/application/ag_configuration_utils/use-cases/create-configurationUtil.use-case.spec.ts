/* eslint-disable prettier/prettier */
import { CreateConfigurationUtilUseCase } from './index.use-case';
import { IConfigurationUtilRepository } from 'src/domain/ag_configuration_utils/interface/configuration_utils.interface';
import { CreateConfigurationUtilDto } from 'src/presentation/dtos/ag_configuration_utils/index.dto';

describe('CreateConfigurationUtilUseCase', () => {
  let useCase: CreateConfigurationUtilUseCase;
  let repository: IConfigurationUtilRepository;

  beforeEach(() => {
    repository = {
      create: jest.fn(),
    } as any;

    useCase = new CreateConfigurationUtilUseCase(repository);
  });

  it('should call repository.create with correct parameters', async () => {
    const dto: CreateConfigurationUtilDto = {
      name: "utils",
      basic_coste_hour: 12.5,
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro creado',
      data: [{
                id: 1,
                name: 'utils',
                basic_coste_hour: 12.5,
            }],
            all: 1,
      };

    (repository.create as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto, userId);

    expect(repository.create).toHaveBeenCalledWith(dto, userId);
    expect(result).toEqual(expectedResult);
  });
});