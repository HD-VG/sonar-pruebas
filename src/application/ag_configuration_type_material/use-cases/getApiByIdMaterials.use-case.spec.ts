/* eslint-disable prettier/prettier */
import { GetApiByIdMaterialUseCase } from './index.use-case';
import { IConfigurationTypeMaterialRepository } from 'src/domain/ag_configuration_type_material/interface/configuration_type_material.interface';
import { Materials } from 'src/presentation/dtos/ag_configuration_type_material/index.dto';
describe('GetApiByIdMaterialUseCase', () => {
    let useCase: GetApiByIdMaterialUseCase;
    let repository: IConfigurationTypeMaterialRepository;

    beforeEach(() => {
        repository = {
        findByIdDataApi: jest.fn(),
        } as any;

        useCase = new GetApiByIdMaterialUseCase(repository);
    });

    it('should call repository.findByIdDataApi with correct parameters', async () => {
        const id: number = 1;
        const data1: Materials = {
            codigo: "string",
            padre: "string",
            nivel: 10,
            ramas: 10,
            nombre: "string",
            unidad: "string",
            valMinimo: 10,
            valMaximo: 10,
            precioUs: 10,
            PrecioBs: 10,
            tipoItem: "string",
            iAlmacen: "string",
            cantidadD: 10,
            cantidadH: 10,
            saldoCantidad: 10,
            debeBs: 10,
            HaberBs: 10,
            SaldoCosto: 10
        }
        const expectedResult = { status: true, message: 'Registro encontrado de la URL',
        data: [{
                    data1
                }],
                all: 1,
        };

        (repository.findByIdDataApi as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(id);

        expect(repository.findByIdDataApi).toHaveBeenCalledWith(id);
        expect(result).toEqual(expectedResult);
    });
});