/* eslint-disable prettier/prettier */
import { Sampling } from "src/domain/cc_sampling/entities/sampling.entity";
import { ChainOfCustody } from "../../../domain/cc_custody/entities/chain_of_custody.entity";
import { Transport } from "src/domain/cc_transport/entities/transport.entity";
import { Applicant } from "src/domain/cc_applicant/entities/applicant.entity";

export class CustodyPrintDTO {
    static fromEntity(
        custody: ChainOfCustody,
        sampling?: Sampling,
        transport?: Transport,
        applicant?: Applicant,
    ) {
        return {
            id: custody.id,
            code_custody: custody.code_custody,
            laboratoryMB: custody.laboratoryMB,
            laboratoryFQ: custody.laboratoryFQ,
            code_thermohygrometer: custody.code_thermohygrometer,
            code_thermometer_m_m: custody.code_thermometer_m_m,
            code_thermometer: custody.code_thermometer,
            code_colorimeter: custody.code_colorimeter,
            initial_conservative: custody.initial_conservative,
            create_user_id: custody.create_user_id,
            update_user_id: custody.update_user_id,
            delete_user_id: custody.delete_user_id,
            createAt: custody.createAt,
            updateAt: custody.updateAt,
            deleteAt: custody.deleteAt,
            sampling: sampling ? {
                sample_code: sampling.sample_code,
                description: sampling.description,
                source_of_supply: sampling.source_of_supply,
                quantity: sampling.quantity,
                sample_location: sampling.sample_location,
                sample_point: sampling.sample_point,
                coordinatesX: sampling.coordinatesX,
                coordinatesY: sampling.coordinatesY,
                sampling_technique: sampling.sampling_technique,
                sampling_technique_m: sampling.sampling_technique_m,
                ci_res_a: sampling.ci_res_a,
                ci_res_b: sampling.ci_res_b,
                cond_amb_t: sampling.cond_amb_t,
                cond_amb_h: sampling.cond_amb_h,
                sampling_day: sampling.sampling_day,
                sampling_time: sampling.sampling_time,
                create_user_id: sampling.create_user_id,
                update_user_id: sampling.update_user_id,
                delete_user_id: sampling.delete_user_id,
                createAt: sampling.createAt,
                updateAt: sampling.updateAt,
                deleteAt: sampling.deleteAt,
            } : null,
            transport: transport
                ? {
                    responsable: transport.responsable,
                    user_id: transport.user_id,
                    distance_traveled: transport.distance_traveled,
                    conservative_arrival_stretch: transport.conservative_arrival_stretch,
                    maximum_stretch: transport.maximum_stretch,
                    init_date: transport.init_date,
                    end_date: transport.end_date,
                    init_time: transport.init_time,
                    end_time: transport.end_time,
                    create_user_id: transport.create_user_id,
                    update_user_id: transport.update_user_id,
                    delete_user_id: transport.delete_user_id,
                    createAt: transport.createAt,
                    updateAt: transport.updateAt,
                    deleteAt: transport.deleteAt,
                }
                : null,
            applicant: applicant
                ? {
                    entity_name: applicant.entity_name,
                    location: applicant.location,
                    reference_person: applicant.reference_person,
                    phone: applicant.phone,
                    create_user_id: applicant.create_user_id,
                    update_user_id: applicant.update_user_id,
                    delete_user_id: applicant.delete_user_id,
                    createAt: applicant.createAt,
                    updateAt: applicant.updateAt,
                    deleteAt: applicant.deleteAt,
                }
                : null,
        };
    }
}
