/* eslint-disable prettier/prettier */
import { FindByConfigurationCarsUseCase } from './index.use-case';
import { IConfigurationCarsRepository } from 'src/domain/ag_configuration_cars/interface/configuration_car.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('FindByConfigurationCarsUseCase', () => {
  let useCase: FindByConfigurationCarsUseCase;
  let repository: IConfigurationCarsRepository;

  beforeEach(() => {
    repository = {
      findOne: jest.fn(),
    } as any;

    useCase = new FindByConfigurationCarsUseCase(repository);
  });

  it('should call repository.findOne with correct parameters', async () => {
    const dto: FindById = {
          id: 1,
        };
    const expectedResult = { status: true, message: 'Registro encontrado',
      data: [{
                id: 1,
                id_vehiculo: "ABC123",
                license_plate: "XYZ789",
                make: "Toyota",
                model: "Corolla",
                basic_coste: 2020,
                estado: 1,
                time: "2023-10-10T10:00:00Z",
            }],
            all: 1,
    };

    (repository.findOne as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto);

    expect(repository.findOne).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expectedResult);
  });
});