/* eslint-disable prettier/prettier */
import { DeleteConfigurationCarsUseCase } from './index.use-case';
import { IConfigurationCarsRepository } from 'src/domain/ag_configuration_cars/interface/configuration_car.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('DeleteConfigurationCarsUseCase', () => {
  let useCase: DeleteConfigurationCarsUseCase;
  let repository: IConfigurationCarsRepository;

  beforeEach(() => {
    repository = {
      delete: jest.fn(),
    } as any;

    useCase = new DeleteConfigurationCarsUseCase(repository);
  });

  it('should call repository.delete with correct parameters', async () => {
    const dto: FindById = {
      id: 1,
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro eliminado',
    data: [{
              id: 1,
              id_vehiculo: "1",
              license_plate: "XYZ789",
              make: "Toyota",
              model: "Corolla",
              basic_coste: 2020,
              estado: 1,
              time: "2023-10-10T10:00:00Z",
            }],
            all: 1,
    };

    (repository.delete as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto, userId);

    expect(repository.delete).toHaveBeenCalledWith(dto, userId);
    expect(result).toEqual(expectedResult);
  });
});