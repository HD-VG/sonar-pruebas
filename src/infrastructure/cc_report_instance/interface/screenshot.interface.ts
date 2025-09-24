/* eslint-disable prettier/prettier */
export interface IChainOfCustodySnapshot {
  id: number;
  code_custody: string;
  laboratoryMB: boolean;
  laboratoryFQ: boolean;
  code_thermohygrometer: string;
  code_thermometer_m_m: string;
  code_thermometer: string;
  code_colorimeter: string;
  initial_conservative: string;
  createAt: Date; 
  updateAt: Date | null;
  deleteAt: Date | null;
  applicant: IApplicantSnapshot;
  transport: ITransportSnapshot;
  configurationVersion: IConfigurationVersionSnapshot;
  samplings: ISamplingSnapshot[];
  // reports?: IReportSnapshot[];
}

export interface IApplicantSnapshot {
  id: number;
  entity_name: string;
  location: string;
  reference_person: string;
  phone: string;
  create_user_id?: number;
  update_user_id?: number;
  delete_user_id?: number;
  createAt: Date;
  updateAt?: Date | null;
  deleteAt?: Date | null;
}

export interface ITransportSnapshot {
  id: number;
  responsable: string;
  user_id: number;
  distance_traveled: string;
  conservative_arrival_stretch: string;
  maximum_stretch: string;
  init_date: Date;
  end_date: Date;
  init_time: string;
  end_time: string;
  create_user_id?: number;
  update_user_id?: number;
  delete_user_id?: number;
  createAt: Date;
  updateAt?: Date | null;
  deleteAt?: Date | null;
}

export interface IConfigurationVersionSnapshot {
  id: number;
  code_configuration: string;
  version_configuration: string;
  createAt: Date;
  updateAt?: Date | null;
  deleteAt?: Date | null;
}

export interface ISamplingSnapshot {
  id: number;
  type_code: string;
  sample_code: string;
  description: string;
  quantity: number;
  sample_location: string;
  sample_point: string;
  sampling_day: Date;
  sampling_time: string;
  sampling_technique: string;
  sampling_technique_m: string;
  source_of_supply: string;
  coordinatesX: string;
  coordinatesY: string;
  cond_amb_h: number;
  cond_amb_t: number;
  ci_res_a: number;
  ci_res_b: number;
  sampling_aceptation?: string | null;
  status_ph: boolean;
  status_clr: boolean;
  testResults: ITestResultSnapshot[];
  createAt: Date;
  updateAt?: Date | null;
  deleteAt: Date | null;
}

export interface ITestResultSnapshot {
  id: number;
  parameter: string;
  value_a: number;
  value_b: number;
  average: number;
  result: number;
  used_formula: boolean;
  createAt: Date;
  updateAt?: Date | null;
  deleteAt: Date | null;
  configuration: IConfigurationSnapshot;
}

export interface IConfigurationSnapshot {
  id: number;
  formula: string;
  instrument_used: string;
  status_configuration: boolean;
  approved_by_apps: boolean;
  createAt: Date;
  updateAt?: Date | null;
  deleteAt: Date | null;
}