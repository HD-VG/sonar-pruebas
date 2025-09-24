/* eslint-disable prettier/prettier */
import { GetListConfigurationCarsUseCase } from './index.use-case';
import { IConfigurationCarsRepository } from 'src/domain/ag_configuration_cars/interface/configuration_car.interface';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { Vehicles } from 'src/presentation/dtos/ag_configuration_cars/getApiCars.dto';
describe('GetListConfigurationCarsUseCase', () => {
    let useCase: GetListConfigurationCarsUseCase;
    let repository: IConfigurationCarsRepository;

    beforeEach(() => {
        repository = {
        list: jest.fn(),
        } as any;

        useCase = new GetListConfigurationCarsUseCase(repository);
    });

    it('should call repository.list with correct parameters', async () => {
        const pgdto: PaginationDto = {
                    limit:10,
                    offset: 1,
                    parameter: 'ABC123',
                    rol: 'ADMIN',
                };
        const data1: Vehicles = {
            id_vehiculo: 1,
            placa: "XYZ789",
            marca: "Toyota", 
            modelo: "Corolla",
            costo_base: 2020,
            estado: 1,
        }
        const data2: Vehicles = {
            id_vehiculo: 2,
            placa: "XYZ789",
            marca: "Toyota", 
            modelo: "Corolla",
            costo_base: 2020,
            estado: 1,
        }
        const expectedResult = { status: true, message: 'Registros encontrados de la URL',
        data: [{
                    data1
                },
                {
                    data2
                }],
                all: 2,
        };

        (repository.list as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(pgdto);

        expect(repository.list).toHaveBeenCalledWith(pgdto);
        expect(result).toEqual(expectedResult);
    });
});