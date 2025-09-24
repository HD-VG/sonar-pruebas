/* eslint-disable prettier/prettier */
import { UpdateConfigurationUtilUseCase } from './index.use-case';
import { IConfigurationUtilRepository } from 'src/domain/ag_configuration_utils/interface/configuration_utils.interface';
import { UpdateConfigurationUtilDto } from 'src/presentation/dtos/ag_configuration_utils/index.dto';

describe('UpdateConfigurationUtilUseCase', () => {
  let useCase: UpdateConfigurationUtilUseCase;
  let repository: IConfigurationUtilRepository;

  beforeEach(() => {
    repository = {
      update: jest.fn(),
    } as any;

    useCase = new UpdateConfigurationUtilUseCase(repository);
  });

  it('should call repository.update with correct parameters', async () => {
    const id = 1;
    const dto: UpdateConfigurationUtilDto = {
      name: 'UtilActualizado',
      basic_coste_hour: 15.0,
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro Actualizado',
      data:[{
        id: 1,
        name: "UtilActualizado",
        basic_coste_hour: 15.0
      }]
    };

    (repository.update as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(id, dto, userId);

    expect(repository.update).toHaveBeenCalledWith(id, dto, userId);
    expect(result).toEqual(expectedResult);
  });
});