/* eslint-disable prettier/prettier */
import { GetSnapshotRegisterUseCase } from './index-register.use-case';
import { IRegisterRepository } from 'src/domain/ag_register/interface/register-repository.interface';
import { SnapshotDTO } from 'src/presentation/dtos/ag_register/snapshot.dto'; 

describe('GetSnapshotRegisterUseCase', () => {
    let useCase: GetSnapshotRegisterUseCase;
    let repository: IRegisterRepository;

    beforeEach(() => {
        repository = {
            getSnapshot: jest.fn(),
        } as any;

        useCase = new GetSnapshotRegisterUseCase(repository);
    });

    it('should call repository.getSnapshot with correct parameters', async () => {
        const id: number = 1;

        const snapshot: SnapshotDTO = {
            id: 10,
            reason: "Reporte de prueba",
            address_dagme: "Av. Bolívar #123",
            date_dagme: new Date("2025-09-09"),
            time_start: "08:00:00",
            time_water: "09:00:00",
            perforation: "Perforación inicial",
            code: "DAGME-001",
            cite: 1001,
            code_reporter: "RPT-001",
            time_init: "10:00:00",
            time_end: "15:00:00",
            transcurred: 300,
            transcurred_worker: 280,
            drill_hole: 3,
            createAt: new Date("2025-09-09"),
            reporter_name: "Juan",
            reporter_lastname: "Pérez",
            reporter_ci: "1234567",
            reporter_phone: "70012345",
            reporter_adrress: "Zona Central",
            reported_name: "Pedro",
            reported_lastname: "López",
            reported_ci: "9876543",
            reported_phone: "70123456",
            reported_address: "Av. Las Américas",
            machine_ids: [
                { id: 1, 
                    name: "Excavadora", 
                    basic_coste: 500, 
                    basic_coste_year: 6000, 
                    basic_coste_hour: 50, 
                    create_user_id: 1, 
                    update_user_id: 1, 
                    delete_user_id: 0, 
                    createAt: new Date(), 
                    updateAt: new Date(), 
                    deleteAt: null }
            ],
            dagme_ids: [
                { id: 1, 
                    name: "Dagme Tipo A", 
                    status: true, 
                    create_user_id: 1, 
                    update_user_id: 1, 
                    delete_user_id: 0, 
                    createAt: new Date(), 
                    updateAt: new Date(), 
                    deleteAt: null }
            ],
            work_ids: [
                { id: 1, 
                    name: "Trabajo de perforación", 
                    create_user_id: 1, 
                    update_user_id: 1, 
                    delete_user_id: 0, 
                    createAt: new Date(), 
                    updateAt: new Date(), 
                    deleteAt: null }
            ],
            util_ids: [
                { id: 1, 
                    name: "Trabajo de perforación",
                    basic_coste_hour: 20, 
                    create_user_id: 1, 
                    update_user_id: 1, 
                    delete_user_id: 0, 
                    createAt: new Date(), 
                    updateAt: new Date(), 
                    deleteAt: null }
            ],
            assignment_user_ids: [
                { id: 1, 
                    userName: "operador1", 
                    rolName: "Supervisor", 
                    rolCost: 100 }
            ],
            configurationTypeMaterials_ids: [
                { id: 1, 
                    code: "M-001", 
                    parent: "root", 
                    level: 1, 
                    branches: 0, 
                    name: "Cemento", 
                    unit: "kg", 
                    val_minimun: 10, 
                    val_maximun: 100, 
                    price_us: 5, 
                    price_bs: 35, 
                    type_item: "material", 
                    i_stock: "Y", 
                    quantity_d: 50, quantity_h: 0, balande_amount: 50, debit_bs: 0, credit_bs: 0, balance_cost: 1750, unit_requested: "kg", quantity: 50, total_cost: 1750, create_user_id: 1, update_user_id: 1, delete_user_id: 0, createAt: new Date(), updateAt: new Date(), deleteAt: null }
            ],
            configurationCars_ids: [
                { id: 1, 
                    id_vehiculo: "V-001", 
                    license_plate: "XYZ-789", 
                    make: "Toyota", 
                    model: "Hilux", 
                    basic_coste: 100, 
                    estado: 1, 
                    time: "02:00:00", 
                    create_user_id: 1, 
                    update_user_id: 1, 
                    delete_user_id: 0, 
                    createAt: new Date(), 
                    updateAt: new Date(), 
                    deleteAt: null }
            ],
            coste_water: { id: 1, 
                name: "Agua Potable", 
                basic_coste: 2, height: 10, 
                cohefficient_discharge: 5, 
                create_user_id: 1, 
                update_user_id: 1, 
                delete_user_id: 0, 
                createAt: new Date(), 
                updateAt: new Date(), 
                deleteAt: null },
            coste_recurring: [
                { id: 1, 
                    name: "Costo recurrente 1", 
                    basic_coste: 200, 
                    create_user_id: 1, 
                    update_user_id: 1, 
                    delete_user_id: 0, 
                    createAt: new Date(), 
                    updateAt: new Date(), 
                    deleteAt: null }
            ]
        };

        const expectedResult = { 
            status: true, 
            message: 'Registro encontrado',
            data: [ snapshot ],
            all: 1
        };

        (repository.getSnapshot as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(id);

        expect(repository.getSnapshot).toHaveBeenCalledWith(id);
        expect(result).toEqual(expectedResult);
    });
});
