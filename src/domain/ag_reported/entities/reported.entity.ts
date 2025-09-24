/* eslint-disable prettier/prettier */
import { formatDate } from 'src/common/utils/date.utils';
import { Register } from 'src/domain/ag_register/entities/register.entity';
import { CreateReportedDto } from 'src/presentation/dtos/ag_reported/create-reported.dto';
import { UpdateReportedDto } from 'src/presentation/dtos/ag_reported/update-reported.dto';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('ag_reported')
export class Reported {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  lastname: string;

  @Column()
  ci: string;

  @Column()
  phone: string;

  @Column()
  email: string;

  @Column()
  address: string;

  @Column({ nullable: true })
  create_user_id: number;

  @Column({ nullable: true })
  update_user_id: number;

  @Column({ nullable: true })
  delete_user_id: number;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createAt: Date;

  @UpdateDateColumn({
    name: 'update_at',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updateAt: Date;

  @DeleteDateColumn({ 
    name: 'delete_at', 
    type: 'timestamp', 
    nullable: true })
  deleteAt: Date;

  @OneToMany(()=>Register, (register) => register.reported)
  register: Register[];

  constructor(data?: Partial<Reported>) {
    if (data) Object.assign(this, data);
  }
  static create(dto: CreateReportedDto, userId: number): Reported {
    const entities = new Reported();
    entities.name = dto.name.toUpperCase();
    entities.lastname = dto.lastname.toUpperCase();
    entities.ci = dto.ci
    entities.phone = dto.phone
    entities.email = dto.email
    entities.address = dto.address.toUpperCase();
    entities.create_user_id = userId;
    entities.createAt = new Date();
    return entities;
  }
  update(dto: UpdateReportedDto, userId: number) {
    this.name = dto.name.toUpperCase();
    this.lastname = dto.lastname.toUpperCase();
    this.ci = dto.ci
    this.phone = dto.phone
    this.email = dto.email
    this.address = dto.address.toUpperCase();
    this.update_user_id = userId;
    this.updateAt = new Date();
  }

  delete(user: number) {
    this.delete_user_id = user;
    this.deleteAt = new Date();
  }

  list() {
    return {
      id: this.id,
      name: this.name,
      lastname: this.lastname,
      ci:this.ci,
      phone:this.phone,
      email:this.email,
      address:this.address,
      createAt: formatDate(this.createAt.toString()),
    };
  }
}
