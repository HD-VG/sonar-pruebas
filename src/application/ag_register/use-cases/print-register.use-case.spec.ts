/* eslint-disable prettier/prettier */
import { PrintRegisterUseCase } from './index-register.use-case';
import { IRegisterRepository } from 'src/domain/ag_register/interface/register-repository.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('PrintRegisterUseCase', () => {
    let useCase: PrintRegisterUseCase;
    let repository: IRegisterRepository;

    beforeEach(() => {
        repository = {
        printRegister: jest.fn(),
        } as any;

        useCase = new PrintRegisterUseCase(repository);
    });

    it('should call repository.printRegister with correct parameters', async () => {
        const dto: FindById = {
            id: 1,
            };
        const expectedResult = { status: true, message: 'Registro encontrado',
        data: [
                {
                    id: 2,
                    reason: "actualizado",
                    address_dagme: "Av. Siempre Viva 123",
                    date_dagme: "2025-08-27T04:00:00.000Z",
                    time_start: "08:30:00",
                    perforation: "Perforación principal",
                    code: "ABC123",
                    code_reporter: "123",
                    time_init: "10:00:00",
                    time_end: "18:00:00",
                    transcurred: 555,
                    transcurred_worker: null,
                    drill_hole: 5,
                    createAt: "2025-09-09T19:23:33.365Z",
                    reporter_name: "MATIAS",
                    reporter_lastname: "DAZA BARRON",
                    reporter_ci: "13326396",
                    reporter_phone: "69613005",
                    reporter_adrress: "AV. JAIME MENDOZA",
                    reported_name: "MATIAS",
                    reported_lastname: "DAZA BARRON",
                    reported_ci: "13326396",
                    reported_phone: "69613005",
                    reported_address: "EL RELOJ",
                    machine_ids: [
                    {
                        id: 1,
                        name: "MACHINE PRUEBA",
                        basic_coste: "10.00000000",
                        basic_coste_year: "0.02739726",
                        basic_coste_hour: "0.00114155",
                        create_user_id: 1,
                        update_user_id: null,
                        delete_user_id: null,
                        createAt: "2025-09-09T19:20:34.147Z",
                        updateAt: "2025-09-09T23:20:33.019Z",
                        deleteAt: null
                    },
                    {
                        id: 2,
                        name: "MACHINE PRUEBA",
                        basic_coste: "10.00000000",
                        basic_coste_year: "0.02739726",
                        basic_coste_hour: "0.00114155",
                        create_user_id: 1,
                        update_user_id: null,
                        delete_user_id: null,
                        createAt: "2025-09-09T19:20:37.352Z",
                        updateAt: "2025-09-09T23:20:36.392Z",
                        deleteAt: null
                    }
                    ],
                    dagme_ids: [
                    {
                        id: 1,
                        name: "PRUEBA DAGME 01",
                        status: true,
                        create_user_id: 1,
                        update_user_id: null,
                        delete_user_id: null,
                        createAt: "2025-09-09T19:20:14.407Z",
                        updateAt: "2025-09-09T23:20:14.002Z",
                        deleteAt: null
                    },
                    {
                        id: 2,
                        name: "PRUEBA DAGME 01",
                        status: true,
                        create_user_id: 1,
                        update_user_id: null,
                        delete_user_id: null,
                        createAt: "2025-09-09T19:20:18.511Z",
                        updateAt: "2025-09-09T23:20:15.981Z",
                        deleteAt: null
                    }
                    ],
                    work_ids: [
                    {
                        id: 1,
                        name: "WORK PRUEBA",
                        create_user_id: 1,
                        update_user_id: null,
                        delete_user_id: null,
                        createAt: "2025-09-09T19:20:52.207Z",
                        updateAt: "2025-09-09T23:20:50.265Z",
                        deleteAt: null
                    },
                    {
                        id: 2,
                        name: "WORK PRUEBA",
                        create_user_id: 1,
                        update_user_id: null,
                        delete_user_id: null,
                        createAt: "2025-09-09T19:20:55.435Z",
                        updateAt: "2025-09-09T23:20:53.663Z",
                        deleteAt: null
                    }
                    ],
                    util_ids: [
                    {
                        id: 1,
                        name: "UTILS PRUEBA",
                        basic_coste_hour: "100.00000000",
                        create_user_id: 1,
                        update_user_id: null,
                        delete_user_id: null,
                        createAt: "2025-09-09T19:21:10.590Z",
                        updateAt: "2025-09-09T23:21:10.226Z",
                        deleteAt: null
                    },
                    {
                        id: 2,
                        name: "UTILS PRUEBA",
                        basic_coste_hour: "100.00000000",
                        create_user_id: 1,
                        update_user_id: null,
                        delete_user_id: null,
                        createAt: "2025-09-09T19:21:12.676Z",
                        updateAt: "2025-09-09T23:21:10.067Z",
                        deleteAt: null
                    }
                    ],
                    assignment_user_ids: [
                    {
                        id: 1,
                        userName: "Juan Carlos Vasquez Macias",
                        rolName: "administrador",
                        rolCost: 0
                    },
                    {
                        id: 2,
                        userName: "Juan Pablo Raya Romero",
                        rolName: "laboratorio",
                        rolCost: 0
                    }
                    ],
                    configurationTypeMaterials_ids: [],
                    configurationCars_ids: [],
                    coste_water: 915.4,
                    coste_workers: 10,
                    coste_car: 0,
                    coste_material: 0,
                    coste_util: 10,
                    coste_machine: 10,
                    coste_recurring: 45,
                    area: "1.9635e-5",
                    caudalHoras: "9.8960e+0",
                    volumen: "9.1538e+1",
                    costeWater: "9.1540e+2",
                    coste_total: null
                }
                ],
                all: 1,
        };

        (repository.printRegister as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto);

        expect(repository.printRegister).toHaveBeenCalledWith(dto);
        expect(result).toEqual(expectedResult);
    });
});