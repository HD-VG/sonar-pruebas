/* eslint-disable prettier/prettier */
import { UpdateConfigurationTypeMachineUseCase } from './index.use-case';
import { IConfigurationTypeMachineRepository } from 'src/domain/ag_configuration_type_machine/interface/configuration_type_machine.interface';
import { UpdateConfigurationTypeMachineDto } from 'src/presentation/dtos/ag_configuration_type_machine/index.dto';

describe('UpdateConfigurationTypeMachineUseCase', () => {
  let useCase: UpdateConfigurationTypeMachineUseCase;
  let repository: IConfigurationTypeMachineRepository;

  beforeEach(() => {
    repository = {
      update: jest.fn(),
    } as any;

    useCase = new UpdateConfigurationTypeMachineUseCase(repository);
  });

  it('should call repository.update with correct parameters', async () => {
    const id = 1;
    const dto: UpdateConfigurationTypeMachineDto = {
      name: 'MachineActualizado',
      basic_coste: 2020
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro Actualizado',
      data:[{
        id: 1,
        name: "MachineActualizado",
        basic_coste: 2020
      }]
    };

    (repository.update as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(id, dto, userId);

    expect(repository.update).toHaveBeenCalledWith(id, dto, userId);
    expect(result).toEqual(expectedResult);
  });
});