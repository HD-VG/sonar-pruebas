/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateConfigurationTypeMaterialDto {
    //primera version de prrueba
    // // Identificador externo (ej. Poseidón u otro sistema)
    // @IsNotEmpty()
    // @IsString()
    // id_poseidon: string;

    // // Código SIN (para facturación tributaria en Bolivia)
    // @IsNotEmpty()
    // @IsString()
    // code_sin: string;

    // // Código de actividad económica (SIN)
    // @IsNotEmpty()
    // @IsString()
    // code_activity: string;

    // // Nombre del material o ítem
    // @IsNotEmpty()
    // @IsString()
    // name: string;

    // // Unidad de medida (kg, lt, m, etc.)
    // @IsNotEmpty()
    // @IsString()
    // unit: string;

    // // Cantidad inicial registrada
    // @IsNotEmpty()
    // @IsNumber()
    // quantity: number;

    // // Precio en bolivianos (monto base)
    // @IsNotEmpty()
    // @IsNumber()
    // price_bs: number;

    // // Precio en UFV (si aplica, depende de indexing_ufv)
    // @IsOptional()
    // @IsNumber()
    // amount_ufv?: number;

    // // Define si se indexa en UFV (S/N o true/false)
    // @IsOptional()
    // @IsString()
    // indexing_ufv?: string;

    // // Tipo de ítem (ej. materia prima, producto terminado)
    // @IsOptional()
    // @IsString()
    // type_item?: string;

    // // Si el ítem maneja stock
    // @IsOptional()
    // @IsString()
    // i_stock?: string;

    //ahora esperaremos esto de la base de la api para crear
    
    /*ahora si creamos con la url*/
    @IsNumber()
    @IsNotEmpty()
    register_id: number;

    @IsNumber()
    @IsNotEmpty()
    materialas: number;

    @IsNumber()
    @IsNotEmpty()
    quantity: number;

    @IsString()
    @IsNotEmpty()
    unit: string
    @IsNotEmpty()
    codigo: string;
    @IsNotEmpty()
    padre: string;
    @IsNotEmpty()
    nivel: number;
    @IsNotEmpty()
    ramas: number;
    @IsNotEmpty()
    nombre: string;
    @IsNotEmpty()
    unidad: string;
    @IsNotEmpty()
    valMinimo: number;
    @IsNotEmpty()
    valMaximo: number;
    @IsNotEmpty()
    precioUs: number;
    @IsNotEmpty()
    PrecioBs: number;
    @IsNotEmpty()
    tipoItem: string;
    @IsNotEmpty()
    iAlmacen: string;
    @IsNotEmpty()
    cantidadD: number;
    @IsNotEmpty()
    cantidadH: number;
    @IsNotEmpty()
    saldoCantidad: number;
    @IsNotEmpty()
    debeBs: number;
    @IsNotEmpty()
    HaberBs: number;
    @IsNotEmpty()
    SaldoCosto: number
}
