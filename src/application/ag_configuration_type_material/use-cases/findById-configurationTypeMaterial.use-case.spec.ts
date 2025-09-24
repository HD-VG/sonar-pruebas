/* eslint-disable prettier/prettier */
import { FindByConfigurationTypeMaterialUseCase } from './index.use-case';
import { IConfigurationTypeMaterialRepository } from 'src/domain/ag_configuration_type_material/interface/configuration_type_material.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('FindByConfigurationTypeMaterialUseCase', () => {
  let useCase: FindByConfigurationTypeMaterialUseCase;
  let repository: IConfigurationTypeMaterialRepository;

  beforeEach(() => {
    repository = {
      findOne: jest.fn(),
    } as any;

    useCase = new FindByConfigurationTypeMaterialUseCase(repository);
  });

  it('should call repository.findOne with correct parameters', async () => {
    const dto: FindById = {
          id: 1,
        };
    const expectedResult = { status: true, message: 'Registro encontrado',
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
            }],
            all: 1,
    };

    (repository.findOne as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto);

    expect(repository.findOne).toHaveBeenCalledWith(dto);
    expect(result).toEqual(expectedResult);
  });
});