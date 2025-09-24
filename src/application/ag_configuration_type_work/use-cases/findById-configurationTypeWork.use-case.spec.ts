/* eslint-disable prettier/prettier */
import { FindByConfigurationTypeWorkUseCase } from './index.use-case';
import { IConfigurationTypeWorkRepository } from 'src/domain/ag_configuration_type_work/interface/configuration_type_work.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('FindByConfigurationTypeWorkUseCase', () => {
  let useCase: FindByConfigurationTypeWorkUseCase;
  let repository: IConfigurationTypeWorkRepository;

  beforeEach(() => {
    repository = {
      findOne: jest.fn(),
    } as any;

    useCase = new FindByConfigurationTypeWorkUseCase(repository);
  });

  it('should call repository.findOne with correct parameters', async () => {
    const dto: FindById = {
          id: 1,
        };
    const expectedResult = { status: true, message: 'Registro encontrado',
      data: [{
                id: 1,
                name: "Work",
            }],
            all: 1,
    };

    (repository.findOne as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto);

    expect(repository.findOne).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expectedResult);
  });
});