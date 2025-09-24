/* eslint-disable prettier/prettier */
import { Register } from 'src/domain/ag_register/entities/register.entity';
import { CreateConfigurationCarDto,UpdateConfigurationCarDto } from 'src/presentation/dtos/ag_configuration_cars/index_configuration_cars.dto';
import { formatDate } from 'src/common/utils/date.utils';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('ag_configuration_cars')
export class ConfigurationCars {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  id_vehiculo: string;

  @Column({ nullable: true })
  license_plate: string;

  @Column({ nullable: true })
  make: string;

  @Column({ nullable: true })
  model: string;

  @Column({ type: 'decimal', precision: 12, scale: 8 })
  basic_coste: number;

  @Column({ nullable: true })
  estado: number;

  @Column({ nullable: true })
  time: string;

  @Column({ nullable: true })
  create_user_id: number;

  @Column({ nullable: true })
  update_user_id: number;

  @Column({ nullable: true })
  delete_user_id: number;

  @ManyToOne(() => Register, register => register.configurationCar)
  @JoinColumn({ name: 'register_id' })
  register: Register;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createAt: Date;

  @UpdateDateColumn({
    name: 'update_at',
    type: 'timestamp',
    nullable: true,
  })
  updateAt: Date;

  @DeleteDateColumn({ 
    name: 'delete_at', 
    type: 'timestamp', 
    nullable: true })
  deleteAt: Date;

  constructor(data?: Partial<ConfigurationCars>) {
    if (data) Object.assign(this, data);
  }
  static create(dto,createConfigurationCarDto:CreateConfigurationCarDto,register, user_id: number): ConfigurationCars {
    const entities = new ConfigurationCars();
    entities.id_vehiculo = dto.id_vehiculo;
    entities.license_plate = dto.placa.toUpperCase();
    entities.make = dto.marca.toUpperCase();
    entities.model = dto.modelo.toUpperCase();
    entities.basic_coste = dto.costo_base;
    entities.estado = dto.estado;
    entities.time = createConfigurationCarDto.time;
    entities.register = register;
    entities.create_user_id = user_id;
    entities.createAt = new Date();
    return entities;
  }
  update(dto: UpdateConfigurationCarDto,getCarsByIdApi,register,userId : number) {
    this.id_vehiculo = getCarsByIdApi.id_vehiculo ?? this.id_vehiculo;
    this.license_plate = getCarsByIdApi.placa.toUpperCase() ?? this.license_plate;
    this.make = getCarsByIdApi.toUpperCase().marca ?? this.make;
    this.model = getCarsByIdApi.toUpperCase().modelo ?? this.model;
    this.basic_coste = getCarsByIdApi.costo_base ?? this.basic_coste;
    this.estado = getCarsByIdApi.estado ?? this.estado;
    this.time = dto.time ?? this.time;
    this.register = register ?? this.register;
    this.update_user_id = userId;
    this.updateAt = new Date();
    return this;
  }
  delete(userId : number){
    this.delete_user_id= userId;
    this.deleteAt = new Date();
    return this;
  }
  getResponse(){
    return{
      id: this.id,
      id_vehiculo: this.id_vehiculo,
      license_plate: this.license_plate,
      make: this.make,
      model: this.model,
      basic_coste: this.basic_coste,
      estado: this.estado,
      time: this.time,
      register: this.register ? {
        reason: this.register.reason,
        address_dagme: this.register.address_dagme,
        time_start: this.register.time_start,
        time_water: this.register.time_water,
        perforation: this.register.perforation,
        code: this.register.code,
        cite: this.register.cite,
        time_init: this.register.time_init,
        time_end: this.register.time_end,
        drill_hole: this.register.drill_hole,
      } : null, 
      create_user_id: this.create_user_id,
      createAt : formatDate(this.createAt.toString())
    }
  }
}