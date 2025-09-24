/* eslint-disable prettier/prettier */
//esto es para listar los cars de la url
export class StoreVehicles {
    data: Vehicles;
}
export class Vehicles {
    id_vehiculo: number;
    placa: string;
    marca: string;
    modelo: string;
    costo_base: number;
    estado: number;
}
