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
import { CreateConfigurationTypeWorkDto, UpdateConfigurationTypeWorkDto } from 'src/presentation/dtos/ag_configuration_type_work/index.dto';
import { formatDate } from 'src/common/utils/date.utils';
import { Register } from 'src/domain/ag_register/entities/register.entity';
@Entity('ag_configuration_type_work')
export class ConfigurationTypeWork {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  create_user_id: number;

  @Column({ nullable: true })
  update_user_id: number;

  @Column({ nullable: true })
  delete_user_id: number;

  @ManyToMany(() => Register, register => register.configurationTypeWorks)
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
    nullable: true,
  })
  updateAt: Date;

  @DeleteDateColumn({ 
    name: 'delete_at', 
    type: 'timestamp', 
    nullable: true })
  deleteAt: Date;

  constructor (data?: Partial<ConfigurationTypeWork>){
    if(data) Object.assign(this, data);
  }
  static create(dto:CreateConfigurationTypeWorkDto, userId: number ){
    const entities = new ConfigurationTypeWork();
    entities.name = dto.name.toUpperCase();
    entities.create_user_id = userId;
    entities.createAt = new Date();
    return entities;
  }
  update(dto: UpdateConfigurationTypeWorkDto,userId: number){
    this.name = dto.name.toUpperCase() ?? this.name;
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
      create_user_id: this.create_user_id,
      createAt : formatDate(this.createAt.toString())
    }
  }
}
