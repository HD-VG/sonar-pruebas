/* eslint-disable prettier/prettier */
export class MachineDTO {
    id: number;
    name: string;
    basic_coste: number;
    basic_coste_year: number;
    basic_coste_hour: number;
    create_user_id: number;
    update_user_id: number;
    delete_user_id: number;
    createAt: Date;
    updateAt: Date;
    deleteAt: Date | null;
}

export class CarDTO {
    id: number;
    id_vehiculo: string;
    license_plate: string;
    make: string;
    model: string;
    basic_coste: number;
    estado: number;
    time: string;
    create_user_id: number;
    update_user_id: number;
    delete_user_id: number;
    createAt: Date;
    updateAt: Date;
    deleteAt: Date | null;
}

export class MaterialDTO {
    id: number;
    code: string;
    parent: string;
    level: number;
    branches: number;  
    name: string;
    unit: string;
    val_minimun: number;
    val_maximun: number;
    price_us: number;
    price_bs: number;
    type_item: string;
    i_stock: string;
    quantity_d: number;
    quantity_h: number;
    balande_amount: number;
    debit_bs: number;
    credit_bs: number;
    balance_cost: number
    unit_requested: string;
    quantity: number;
    total_cost: number;
    create_user_id: number;
    update_user_id: number;
    delete_user_id: number;
    createAt: Date;
    updateAt: Date;
    deleteAt: Date | null;
}

export class UserAssignmentDTO {
    id: number;
    userName: string;
    rolName: string;
    rolCost: number;
}

export class UtilsDTO {
    id: number;
    name: string;
    basic_coste_hour: number;
    create_user_id: number;
    update_user_id: number;
    delete_user_id: number;
    createAt: Date;
    updateAt: Date;
    deleteAt: Date | null;
}

export class DagmeDTO {
    id: number;
    name: string;
    status: boolean;
    create_user_id: number;
    update_user_id: number;
    delete_user_id : number;
    createAt: Date;
    updateAt: Date;
    deleteAt: Date | null;
}

export class WorkDTO {
    id: number;
    name: string;
    create_user_id: number;
    update_user_id: number;
    delete_user_id: number;
    createAt: Date;
    updateAt: Date;
    deleteAt: Date | null;
}

export class WaterDTO {
    id: number;
    name: string;
    basic_coste: number;
    height: number;
    cohefficient_discharge: number;
    create_user_id: number;
    update_user_id: number;
    delete_user_id: number;
    createAt?: Date;
    updateAt?: Date;
    deleteAt?: Date | null;
}

export class RecurringDTO {
    id: number;
    name: string;
    basic_coste: number;
    create_user_id: number;
    update_user_id: number;
    delete_user_id: number;
    createAt?: Date;
    updateAt?: Date;
    deleteAt?: Date | null;
}

export class SnapshotDTO {
    id: number;
    reason: string;
    address_dagme: string;
    date_dagme: Date;
    time_start: string;
    time_water: string;
    perforation: string;
    code: string;
    cite: number;
    code_reporter: string;
    time_init: string;
    time_end: string;
    transcurred: number;
    transcurred_worker: number;
    drill_hole: number;
    createAt: Date;
    reporter_name: string;
    reporter_lastname: string;
    reporter_ci: string;
    reporter_phone: string;
    reporter_adrress: string;
    reported_name: string;
    reported_lastname: string;
    reported_ci: string;
    reported_phone: string;
    reported_address: string;
    machine_ids?: MachineDTO[];
    dagme_ids?: DagmeDTO[];
    work_ids?: WorkDTO[];
    util_ids?: UtilsDTO[];
    assignment_user_ids?: UserAssignmentDTO[];
    configurationTypeMaterials_ids?: MaterialDTO[];
    configurationCars_ids?: CarDTO[];
    coste_water?: WaterDTO;
    coste_recurring?: RecurringDTO[];
}