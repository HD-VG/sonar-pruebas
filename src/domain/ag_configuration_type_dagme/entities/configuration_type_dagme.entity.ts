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
import { CreateConfigurationTypeDagmeDto, UpdateConfigurationTypeDagmeDto } from 'src/presentation/dtos/ag_configuration_type_dagme/index.dto';
import { formatDate } from 'src/common/utils/date.utils';
import { Register } from 'src/domain/ag_register/entities/register.entity';

@Entity('ag_configuration_type_dagme')
export class ConfigurationTypeDagme {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  status: boolean;

  @Column({ name: 'created_user_id',nullable: true })
  create_user_id: number;

  @Column({ name: 'update_user_id', nullable: true })
  update_user_id: number;

  @Column({ name: 'delete_user_id',nullable: true })
  delete_user_id: number;

  @ManyToMany(() => Register, register => register.configurationTypeDagmes)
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

  constructor(data?:Partial<ConfigurationTypeDagme>){
    if(data) Object.assign(this, data);
  }
  static create(dto: CreateConfigurationTypeDagmeDto, userId: number ):ConfigurationTypeDagme{
    const entities = new ConfigurationTypeDagme();
    entities.name = dto.name.toUpperCase();
    entities.status = true;
    entities.create_user_id = userId;
    entities.createAt = new Date();
    return entities;
  }
  update(dto: UpdateConfigurationTypeDagmeDto, userId){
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
      status: this.status,
      create_user_id: this.create_user_id,
      createAt : formatDate(this.createAt.toString())
    }
  }
}
