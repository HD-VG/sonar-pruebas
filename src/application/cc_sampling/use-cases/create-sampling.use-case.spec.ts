/* eslint-disable prettier/prettier */
import { CreateSamplingUseCase } from 'src/application/cc_sampling/use-cases/create-sampling.use-case';
import { ISamplingRepository } from 'src/domain/cc_sampling/interface/sampling-repository.interface';
import { CreateSamplingDto } from 'src/presentation/dtos/cc_sampling/index.dto';
import { Technique } from 'src/domain/cc_sampling/enum/technique.enum';

describe('CreateSamplingUseCase', () => {
  let useCase: CreateSamplingUseCase;
  let samplingRepository: ISamplingRepository;

  beforeEach(() => {
    samplingRepository = {
      create: jest.fn(),
    } as any;

    useCase = new CreateSamplingUseCase(samplingRepository);
  });

  it('should call samplingRepository.create with dto and userId, and return result', async () => {
    const dto: CreateSamplingDto = {
      sample_code: 'SMP-001',
      type_code: 'agua_potable',
      description: 'Muestra de pozo',
      source_of_supply: 'Pozo municipal',
      quantity: 10,
      sample_location: 'Zona Norte',
      sample_point: 'Punto A',
      coordinatesX: '-17.783',
      coordinatesY: '-63.182',
      sampling_technique: Technique.SIMPLE,
      sampling_technique_m: 'Manual',
      status_ph: true,
      status_clr: false,
      ci_res_a: 1,
      ci_res_b: 2,
      cond_amb_t: 25,
      cond_amb_h: 60,
      sampling_day: new Date('2025-09-09'),
      sampling_time: '10:00',
      chainOfCustody: 1,
    };

    const userId = 1;
    const expectedResult = { status: true, message: 'Muestra creada correctamente' };

    (samplingRepository.create as jest.Mock).mockResolvedValue(expectedResult);

    const result = await useCase.execute(dto, userId);

    expect(samplingRepository.create).toHaveBeenCalledWith(dto, userId);
    expect(result).toEqual(expectedResult);
  });
});