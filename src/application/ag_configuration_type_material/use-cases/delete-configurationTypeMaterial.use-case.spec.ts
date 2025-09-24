/* eslint-disable prettier/prettier */
import { DeleteConfigurationTypeMaterialUseCase } from './index.use-case';
import { IConfigurationTypeMaterialRepository } from 'src/domain/ag_configuration_type_material/interface/configuration_type_material.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('DeleteConfigurationTypeMaterialUseCase', () => {
  let useCase: DeleteConfigurationTypeMaterialUseCase;
  let repository: IConfigurationTypeMaterialRepository;

  beforeEach(() => {
    repository = {
      delete: jest.fn(),
    } as any;

    useCase = new DeleteConfigurationTypeMaterialUseCase(repository);
  });

  it('should call repository.delete with correct parameters', async () => {
    const dto: FindById = {
      id: 1,
    };
    const userId = 1;
    const expectedResult = { status: true, message: 'Registro eliminado',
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

    (repository.delete as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto, userId);

    expect(repository.delete).toHaveBeenCalledWith(dto, userId);
    expect(result).toEqual(expectedResult);
  });
});