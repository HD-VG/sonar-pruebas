/* eslint-disable prettier/prettier */
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  ManyToMany,
} from 'typeorm';
import { CreateConfigurationTypeMachineDto, UpdateConfigurationTypeMachineDto } from 'src/presentation/dtos/ag_configuration_type_machine/index.dto';
import { formatDate } from 'src/common/utils/date.utils';
import { Register } from 'src/domain/ag_register/entities/register.entity';
@Entity('ag_configuration_type_machine')
export class ConfigurationTypeMachine {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'decimal', precision: 16, scale: 8 })
  basic_coste: number;

  @Column({ type: 'decimal', precision: 16, scale: 8 })
  basic_coste_year: number;

  @Column({ type: 'decimal', precision: 16, scale: 8 })
  basic_coste_hour: number;

  @Column({ nullable: true })
  create_user_id: number;

  @Column({ nullable: true })
  update_user_id: number;

  @Column({ nullable: true })
  delete_user_id: number;

  @ManyToMany(() => Register, register => register.configurationTypeMachines)
  registers: Register[];

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createAt: Date;

  @UpdateDateColumn({
    name: 'update_at',
    type: 'timestamp',
    nullable: true
  })
  updateAt: Date;

  @DeleteDateColumn({ 
    name: 'delete_at', 
    type: 'timestamp', 
    nullable: true })
  deleteAt: Date;
  
  constructor (data?: Partial<ConfigurationTypeMachine>){
    if(data) Object.assign(this, data);
  }
  static create(dto:CreateConfigurationTypeMachineDto, userId: number ){
    const entities = new ConfigurationTypeMachine();
    entities.name = dto.name.toUpperCase();
    entities.basic_coste = dto.basic_coste;
    entities.basic_coste_hour = Number(((dto.basic_coste / 365) / 24).toFixed(8))
    entities.basic_coste_year = Number((dto.basic_coste / 365).toFixed(8));
    entities.create_user_id = userId;
    entities.createAt = new Date();
    return entities;
  }
  update(dto: UpdateConfigurationTypeMachineDto,userId: number){
    this.name = dto.name.toUpperCase() ?? this.name;
    this.basic_coste = dto.basic_coste ?? this.basic_coste;
    this.basic_coste_hour = Number(((dto.basic_coste / 365) / 24).toFixed(8));
    this.basic_coste_year = Number((dto.basic_coste / 365).toFixed(8));
    this.update_user_id = userId;
    this.updateAt = new Date();
    return this;
  }
  delete(user : number){
    this.delete_user_id= user;
    this.deleteAt = new Date();
    return this;
  }
  getResponse(){
    return  {
      id: this.id,
      name: this.name,
      basic_coste: this.basic_coste,
      basic_coste_hour: this.basic_coste_hour,
      basic_coste_year: this.basic_coste_year,
      create_user_id: this.create_user_id,
      createAt : formatDate(this.createAt.toString())
    }
  }
}
