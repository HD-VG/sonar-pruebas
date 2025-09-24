/* eslint-disable prettier/prettier */
import { ListReportTemplateUseCase } from 'src/application/cc_report_template/use-case/list-report-template.use-case';
import { IReportTemplateRepository } from 'src/domain/cc_report_template/interface/report-template-repository.interface';

describe('ListReportTemplateUseCase', () => {
  let useCase: ListReportTemplateUseCase;
  let repository: IReportTemplateRepository;

  beforeEach(() => {
    repository = {
      list: jest.fn(),
    } as any;

    useCase = new ListReportTemplateUseCase(repository);
  });

  it('should call repository.list with code_custody and return result', async () => {
    const code_custody = 'CUST-001';
    const expectedResult = {
      status: true,
      message: 'Plantillas listadas',
      data: [
        {
          id: 1,
          code_custody: 'CUST-001',
          type_code: 'agua_potable',
          name: 'Informe Agua Potable',
          expected_parameters: ['pH', 'Turbidez'],
          status_report: true,
        },
      ],
    };

    (repository.list as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(code_custody);

    expect(repository.list).toHaveBeenCalledWith(code_custody);
    expect(result).toEqual(expectedResult);
  });
});