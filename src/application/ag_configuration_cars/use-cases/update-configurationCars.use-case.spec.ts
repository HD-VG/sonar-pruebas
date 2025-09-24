/* eslint-disable prettier/prettier */
import { UpdateConfigurationCarsUseCase } from './index.use-case';
import { IConfigurationCarsRepository } from 'src/domain/ag_configuration_cars/interface/configuration_car.interface';
import { UpdateConfigurationCarDto } from 'src/presentation/dtos/ag_configuration_cars/index_configuration_cars.dto';

describe('UpdateConfigurationCarsUseCase', () => {
  let useCase: UpdateConfigurationCarsUseCase;
  let repository: IConfigurationCarsRepository;

  beforeEach(() => {
    repository = {
      update: jest.fn(),
    } as any;

    useCase = new UpdateConfigurationCarsUseCase(repository);
  });

  it('should call repository.update with correct parameters', async () => {
    const id = 1;
    const dto: UpdateConfigurationCarDto = {
      register_id: 1,
      car: 1,
      time: 'CarActualizado',
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro Actualizado',
      data: [{
                id: 1,
                id_vehiculo: "1",
                license_plate: "XYZ789",
                make: "Toyota",
                model: "Corolla",
                basic_coste: 2020,
                estado: 1,
                time: "CarActualizado",
            }],
            all: 1,
    };

    (repository.update as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(id, dto, userId);

    expect(repository.update).toHaveBeenCalledWith(id, dto, userId);
    expect(result).toEqual(expectedResult);
  });
});