/* eslint-disable prettier/prettier */
import { ListConfigurationVersionUseCase } from 'src/application/cc_configuration_version/use-cases/list-configuration-version.use-case';
import { IConfigurationVersionRepository } from 'src/domain/cc_configuration_version/interface/configuration_version.interface';

describe('ListConfigurationVersionUseCase', () => {
  let useCase: ListConfigurationVersionUseCase;
  let repository: IConfigurationVersionRepository;

  beforeEach(() => {
    repository = {
      listConfigurations: jest.fn(),
    } as any;

    useCase = new ListConfigurationVersionUseCase(repository);
  });

  it('should call repository.listConfigurations and return result', async () => {
    const expectedResult = {
      status: true,
      message: 'Configuraciones listadas',
      data: [
        { id: 1, code_configuration: 'CFG-001', version_configuration: 'v1.0', message_configuration: 'Primera versión' },
        { id: 2, code_configuration: 'CFG-002', version_configuration: 'v1.1', message_configuration: 'Actualización menor' },
      ],
    };

    (repository.listConfigurations as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute();

    expect(repository.listConfigurations).toHaveBeenCalled();
    expect(result).toEqual(expectedResult);
  });
});