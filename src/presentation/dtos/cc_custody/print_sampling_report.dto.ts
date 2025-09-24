/* eslint-disable prettier/prettier */
import { Technique } from "src/domain/cc_sampling/enum/technique.enum";
export class DataClass {
  id?: number;
  code_custody?: string;
  laboratoryMB?: boolean;
  laboratoryFQ?: boolean;
  code_thermohygrometer?: string;
  code_thermometer_m_m?: string;
  code_thermometer?: string;
  code_colorimeter?: string;
  initial_conservative?: string;
  create_user_id?: number;
  update_user_id?: number | null;
  delete_user_id?: number | null;
  createAt?: Date;
  updateAt?: Date | null;
  deleteAt?: Date | null;
  samplings?: Sampling[];
  transport?: Transport;
  applicant?: Applicant;
}

export class Sampling {
  id?: number;
  sample_code?: string;
  description?: string;
  source_of_supply?: string;
  quantity?: number;
  sample_location?: string;
  sample_point?: string;
  coordinatesX?: string;
  coordinatesY?: string;
  sampling_technique?: Technique;
  sampling_technique_m?: string;
  ci_res_a?: number;
  ci_res_b?: number;
  cond_amb_t?: number;
  cond_amb_h?: number;
  sampling_day?: Date;
  sampling_time?: string;
  sampling_conditions?: string[];
  sampling_aceptation?: string;
  create_user_id?: number;
  update_user_id?: number | null;
  delete_user_id?: number | null;
  createAt?: Date | null;
  updateAt?: Date | null;
  deleteAt?: Date | null;
}

export class Transport {
  id?: number;
  responsable?: string;
  user_id?: number;
  distance_traveled?: string;
  conservative_arrival_stretch?: string;
  maximum_stretch?: string;
  init_date?: Date;
  end_date?: Date;
  init_time?: string;
  end_time?: string;
  create_user_id?: number;
  update_user_id?: number | null;
  delete_user_id?: number | null;
  createAt?: Date;
  updateAt?: Date | null;
  deleteAt?: Date | null;
}

export class Applicant {
  id?: number;
  entity_name?: string;
  location?: string;
  reference_person?: string;
  phone?: string;
  createAt?: Date;
  updateAt?: Date | null;
  deleteAt?: Date | null;
}
