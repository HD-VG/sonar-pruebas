/* eslint-disable prettier/prettier */
import { UpdateConfigurationTypeWorkUseCase } from './index.use-case';
import { IConfigurationTypeWorkRepository } from 'src/domain/ag_configuration_type_work/interface/configuration_type_work.interface';
import { UpdateConfigurationTypeWorkDto } from 'src/presentation/dtos/ag_configuration_type_work/index.dto';

describe('UpdateConfigurationTypeWorkUseCase', () => {
  let useCase: UpdateConfigurationTypeWorkUseCase;
  let repository: IConfigurationTypeWorkRepository;

  beforeEach(() => {
    repository = {
      update: jest.fn(),
    } as any;

    useCase = new UpdateConfigurationTypeWorkUseCase(repository);
  });

  it('should call repository.update with correct parameters', async () => {
    const id = 1;
    const dto: UpdateConfigurationTypeWorkDto = {
      name: 'WorkActualizado',
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro Actualizado',
      data:[{
        id: 1,
        name: "WorkActualizado"
      }]
    };

    (repository.update as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(id, dto, userId);

    expect(repository.update).toHaveBeenCalledWith(id, dto, userId);
    expect(result).toEqual(expectedResult);
  });
});