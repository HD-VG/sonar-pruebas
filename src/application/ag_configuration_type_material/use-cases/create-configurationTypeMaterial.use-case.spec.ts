/* eslint-disable prettier/prettier */
import { CreateConfigurationTypeMaterialUseCase } from './index.use-case';
import { IConfigurationTypeMaterialRepository } from 'src/domain/ag_configuration_type_material/interface/configuration_type_material.interface';
import { CreateConfigurationTypeMaterialDto } from 'src/presentation/dtos/ag_configuration_type_material/index.dto';

describe('CreateConfigurationTypeMaterialUseCase', () => {
  let useCase: CreateConfigurationTypeMaterialUseCase;
  let repository: IConfigurationTypeMaterialRepository;

  beforeEach(() => {
    repository = {
      create: jest.fn(),
    } as any;

    useCase = new CreateConfigurationTypeMaterialUseCase(repository);
  });

  it('should call repository.create with correct parameters', async () => {
    const dto: CreateConfigurationTypeMaterialDto = {
      register_id: 1,
      materialas: 10,
      quantity: 10,
      unit: "string",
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
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro creado',
      data: [{
          id: 1,
          code: 1,
          parent: "string",
          level: 10,
          branches: 10,
          name: "string",
          unit: "string",
          val_minimun: 10,
          val_maximun: 1,
          price_us: 10,
          price_bs: 10,
          type_item: "string",
          i_stock: "string",
          quantity_d: 10,
          quantity_h: 10,
          balande_amount: 10,
          quantity: 10,
          debit_bs: 10,
          credit_bs: 10,
          balance_cost: 10,
          unit_requested: "string",
          total_cost: 10
      }]
    };

    (repository.create as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto, userId);

    expect(repository.create).toHaveBeenCalledWith(dto, userId);
    expect(result).toEqual(expectedResult);
  });
});