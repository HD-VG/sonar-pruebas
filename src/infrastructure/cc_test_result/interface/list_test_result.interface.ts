/* eslint-disable prettier/prettier */
export class ParameterResultDto {
  id_test: number;
  parameter: string;
  value_a: number | null;
  value_b: number | null;
  average: number | null;
  result: number | null;
  used_formula?: boolean;
  configuration: string | null;
  createAt: Date;
}

export class TestResultFlatDto {
  custody_id: number;
  code_custody: string;
  sampling_id: number;
  sample_code: string;
  type_code: string;
  description: string;
  source_of_supply: string;
  sampling_day: Date;
  sampling_time: string;
  sampling_technique: string;
  coordinatesX: string;
  coordinatesY: string;
  cond_amb_t: number;
  cond_amb_h: number;

  turbiedad: ParameterResultDto | null;
  ph: ParameterResultDto | null;
  conductividad_electrica: ParameterResultDto | null;
  cloro_residual: ParameterResultDto | null;
}
