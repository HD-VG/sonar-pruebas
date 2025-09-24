/* eslint-disable prettier/prettier */
import { formatDate } from "src/common/utils/date.utils";
import { ChainOfCustody } from "../../../domain/cc_custody/entities/chain_of_custody.entity";

export class ChainOfCustodyDTO {
    constructor(entity: ChainOfCustody) {
        this.id = entity.id;
        this.code_custody = entity.code_custody;
        this.laboratoryMB = entity.laboratoryMB;
        this.laboratoryFQ = entity.laboratoryFQ;
        this.code_thermohygrometer = entity.code_thermohygrometer;
        this.code_thermometer_m_m = entity.code_thermometer_m_m;
        this.code_thermometer = entity.code_thermometer;
        this.code_colorimeter = entity.code_colorimeter;
        this.initial_conservative = entity.initial_conservative;
        this.createAt = formatDate(entity.createAt.toString());
    }

    id: number;
    code_custody: string;
    laboratoryMB: boolean;
    laboratoryFQ: boolean;
    code_thermohygrometer: string;
    code_thermometer_m_m: string;
    code_thermometer: string;
    code_colorimeter: string;
    initial_conservative: string;
    createAt: string;
}
