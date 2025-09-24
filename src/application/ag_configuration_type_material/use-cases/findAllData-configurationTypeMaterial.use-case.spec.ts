/* eslint-disable prettier/prettier */
import { FindAllDataConfigurationTypeMaterialUseCase } from './index.use-case';
import { IConfigurationTypeMaterialRepository } from 'src/domain/ag_configuration_type_material/interface/configuration_type_material.interface';

describe('FindAllDataConfigurationTypeMaterialUseCase', () => {
  let useCase: FindAllDataConfigurationTypeMaterialUseCase;
  let repository: IConfigurationTypeMaterialRepository;

  beforeEach(() => {
    repository = {
      findAllData: jest.fn(),
    } as any;

    useCase = new FindAllDataConfigurationTypeMaterialUseCase(repository);
  });

  it('should call repository.findAllData with correct parameters', async () => {
    const expectedResult = { status: true, message: 'Registros encontrados',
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
            },
            {
                id: 2,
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
            }],
            all: 2,
    };

    (repository.findAllData as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute();

    expect(repository.findAllData).toHaveBeenCalledWith();
    expect(result).toEqual(expectedResult);
  });
});