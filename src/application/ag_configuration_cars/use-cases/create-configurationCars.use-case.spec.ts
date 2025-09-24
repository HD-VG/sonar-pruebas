/* eslint-disable prettier/prettier */
import { CreateConfigurationCarsUseCase } from './index.use-case';
import { IConfigurationCarsRepository } from 'src/domain/ag_configuration_cars/interface/configuration_car.interface';
import { CreateConfigurationCarDto } from 'src/presentation/dtos/ag_configuration_cars/index_configuration_cars.dto';

describe('CreateConfigurationCarsUseCase', () => {
  let useCase: CreateConfigurationCarsUseCase;
  let repository: IConfigurationCarsRepository;

  beforeEach(() => {
    repository = {
      create: jest.fn(),
    } as any;

    useCase = new CreateConfigurationCarsUseCase(repository);
  });

  it('should call repository.create with correct parameters', async () => {
    const dto: CreateConfigurationCarDto = {
      register_id: 1,
      car: 1,
      time: '2023-10-10T10:00:00Z',
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro creado',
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

    (repository.create as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto, userId);

    expect(repository.create).toHaveBeenCalledWith(dto, userId);
    expect(result).toEqual(expectedResult);
  });
});