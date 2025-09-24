/* eslint-disable prettier/prettier */
import { UpdateConfigurationTypeMaterialUseCase } from './index.use-case';
import { IConfigurationTypeMaterialRepository } from 'src/domain/ag_configuration_type_material/interface/configuration_type_material.interface';
import { UpdateConfigurationTypeMaterialDto } from 'src/presentation/dtos/ag_configuration_type_material/index.dto';

describe('UpdateConfigurationTypeMaterialUseCase', () => {
  let useCase: UpdateConfigurationTypeMaterialUseCase;
  let repository: IConfigurationTypeMaterialRepository;

  beforeEach(() => {
    repository = {
      update: jest.fn(),
    } as any;

    useCase = new UpdateConfigurationTypeMaterialUseCase(repository);
  });

  it('should call repository.update with correct parameters', async () => {
    const id = 1;
    const dto: UpdateConfigurationTypeMaterialDto = {
      register_id: 1,
      materialas: 10,
      quantity: 10,
      unit: "MaterialActualizado",
      codigo: "MaterialActualizado",
      padre: "MaterialActualizado",
      nivel: 10,
      ramas: 10,
      nombre: "MaterialActualizado",
      unidad: "MaterialActualizado",
      valMinimo: 10,
      valMaximo: 10,
      precioUs: 10,
      PrecioBs: 10,
      tipoItem: "MaterialActualizado",
      iAlmacen: "MaterialActualizado",
      cantidadD: 10,
      cantidadH: 10,
      saldoCantidad: 10,
      debeBs: 10,
      HaberBs: 10,
      SaldoCosto: 10
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro Actualizado',
      data:[{
          id: 1,
          code: 1,
          parent: "MaterialActualizado",
          level: 10,
          branches: 10,
          name: "MaterialActualizado",
          unit: "MaterialActualizado",
          val_minimun: 10,
          val_maximun: 1,
          price_us: 10,
          price_bs: 10,
          type_item: "MaterialActualizado",
          i_stock: "MaterialActualizado",
          quantity_d: 10,
          quantity_h: 10,
          balande_amount: 10,
          quantity: 10,
          debit_bs: 10,
          credit_bs: 10,
          balance_cost: 10,
          unit_requested: "MaterialActualizado",
          total_cost: 10
      }]
    };

    (repository.update as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(id, dto, userId);

    expect(repository.update).toHaveBeenCalledWith(id, dto, userId);
    expect(result).toEqual(expectedResult);
  });
});