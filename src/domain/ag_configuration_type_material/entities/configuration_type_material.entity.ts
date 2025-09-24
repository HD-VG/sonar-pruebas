/* eslint-disable prettier/prettier */
import { Register } from 'src/domain/ag_register/entities/register.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { CreateConfigurationTypeMaterialDto,UpdateConfigurationTypeMaterialDto } from 'src/presentation/dtos/ag_configuration_type_material/index.dto';

@Entity('ag_configuration_type_material')
export class ConfigurationTypeMaterial {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  code: string;

  @Column({ nullable: true })
  parent: string;

  @Column({ nullable: true })
  level: number;

  @Column({ nullable: true })
  branches: number;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  unit: string;

  @Column({ nullable: true, type: 'decimal', precision: 20, scale: 8 })
  val_minimun: number;

  @Column({ nullable: true, type: 'decimal', precision: 20, scale: 8 })
  val_maximun: number;

  @Column({ nullable: true, type: 'decimal', precision: 20, scale: 8 })
  price_us: number;

  @Column({ nullable: true, type: 'decimal', precision: 20, scale: 8 })
  price_bs: number;

  @Column({ nullable: true })
  type_item: string;

  @Column({ nullable: true })
  i_stock: string;

  @Column({ nullable: true })
  quantity_d: number;

  @Column({ nullable: true })
  quantity_h: number;

  @Column({ nullable: true })
  balande_amount: number;

  @Column({ nullable: true, type: 'decimal', precision: 20, scale: 8 })
  debit_bs: number;

  @Column({ nullable: true, type: 'decimal', precision: 20, scale: 8 })
  credit_bs: number;

  @Column({ nullable: true, type: 'decimal', precision: 20, scale: 8 })
  balance_cost: number

  @Column({ nullable: true})
  unit_requested: string;

  @Column({ nullable: true})
  quantity: number;

  @Column({ nullable: true, type: 'decimal', precision: 20, scale: 8 })
  total_cost: number

  @Column({ nullable: true })
  create_user_id: number;

  @Column({ nullable: true })
  update_user_id: number;

  @Column({ nullable: true })
  delete_user_id: number;

  @ManyToOne(() => Register, register => register.configurationTypeMaterials)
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
    nullable: true,//sin fecha por defecto
  })
  updateAt: Date;

  @DeleteDateColumn({
    name: 'delete_at',
    type: 'timestamp',
    nullable: true,
  })
  deleteAt: Date;

  constructor(data?: Partial<ConfigurationTypeMaterial>) {
    if (data) Object.assign(this, data);
  }

  static create(dto:CreateConfigurationTypeMaterialDto, register,  userId: number) {
    const entities = new ConfigurationTypeMaterial();
    entities.code = dto.codigo.toUpperCase();
    entities.parent = dto.padre.toUpperCase();
    entities.level = dto.nivel;
    entities.branches = dto.ramas;
    entities.name = dto.nombre.toUpperCase();
    entities.unit = dto.unidad.toUpperCase();
    entities.val_minimun = dto.valMinimo;
    entities.val_maximun = dto.valMaximo;
    entities.price_us = dto.precioUs;
    entities.price_bs = dto.PrecioBs;
    entities.type_item = dto.tipoItem.toUpperCase();
    entities.i_stock = dto.iAlmacen.toUpperCase();
    entities.quantity_d = dto.cantidadD;
    entities.quantity_h = dto.cantidadH;
    entities.balande_amount = dto.saldoCantidad;
    entities.debit_bs = dto.debeBs;
    entities.credit_bs = dto.HaberBs;
    entities.balance_cost = dto.SaldoCosto;
    entities.unit_requested = dto.unit;
    entities.total_cost = dto.SaldoCosto;
    entities.quantity = dto.quantity;
    entities.register = register;
    entities.create_user_id = userId;
    entities.createAt = new Date()
    return entities;
  }
  //para el control de si son nulos o indefinidos y ademas poner en mayusculas
  private assignValue<T>(
    newValue: T | null | undefined,
    currentValue: T,
    transform?: (val: T) => T,
  ): T {
    if (newValue == null) return currentValue;
    return transform ? transform(newValue) : newValue;
  }

  update(dto: UpdateConfigurationTypeMaterialDto, register: any, userId: number) {
    this.code = this.assignValue(dto.codigo, this.code, x => x.toUpperCase());
    this.parent = this.assignValue(dto.padre, this.parent, x => x.toUpperCase());
    this.level = this.assignValue(dto.nivel, this.level);
    this.branches = this.assignValue(dto.ramas, this.branches);
    this.name = this.assignValue(dto.nombre, this.name, x => x.toUpperCase());
    this.unit = this.assignValue(dto.unidad, this.unit, x => x.toUpperCase());
    this.val_minimun = this.assignValue(dto.valMinimo, this.val_minimun);
    this.val_maximun = this.assignValue(dto.valMaximo, this.val_maximun);
    this.price_us = this.assignValue(dto.precioUs, this.price_us);
    this.price_bs = this.assignValue(dto.PrecioBs, this.price_bs);
    this.type_item = this.assignValue(dto.tipoItem, this.type_item, x => x.toUpperCase());
    this.i_stock = this.assignValue(dto.iAlmacen, this.i_stock, x => x.toUpperCase());
    this.quantity_d = this.assignValue(dto.cantidadD, this.quantity_d);
    this.quantity_h = this.assignValue(dto.cantidadH, this.quantity_h);
    this.balande_amount = this.assignValue(dto.saldoCantidad, this.balande_amount);
    this.debit_bs = this.assignValue(dto.debeBs, this.debit_bs);
    this.credit_bs = this.assignValue(dto.HaberBs, this.credit_bs);
    this.balance_cost = this.assignValue(dto.SaldoCosto, this.balance_cost);
    this.unit_requested = this.assignValue(dto.unit, this.unit_requested);
    this.total_cost = this.assignValue(dto.SaldoCosto, this.total_cost);
    this.quantity = this.assignValue(dto.quantity, this.quantity);
    this.register = this.assignValue(register, this.register);
    this.update_user_id = userId;
    this.updateAt = new Date();
    return this;
  }

  delete(user: number) {
    this.delete_user_id = user;
    this.deleteAt = new Date();
    return this;
  }
  
  getResponse() {
  return {
    id: this.id,
    code: this.code,
    parent: this.parent,
    level: this.level,
    branches: this.branches,
    name: this.name,
    unit: this.unit,
    val_minimun: this.val_minimun,
    val_maximun: this.val_maximun,
    price_us: this.price_us,
    price_bs: this.price_bs,
    type_item: this.type_item,
    i_stock: this.i_stock,
    quantity_d: this.quantity_d,
    quantity_h: this.quantity_h,
    balande_amount: this.balande_amount,
    quantity: this.quantity,
    debit_bs: this.debit_bs,
    credit_bs: this.credit_bs,
    balance_cost: this.balance_cost,
    unit_requested: this.unit_requested,
    total_cost: this.total_cost,
    createAt: this.createAt,
    create_user_id: this.create_user_id, 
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
  };
}
}
