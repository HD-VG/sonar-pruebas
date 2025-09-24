/* eslint-disable prettier/prettier */
import { Rol } from 'src/domain/auth_rol/entities/rol.entity';
import { User } from 'src/domain/auth_user/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CreateUserRolInterface } from 'src/application/auth_user/interface/asignatio-user-rol.interface'
import { Register } from 'src/domain/ag_register/entities/register.entity';
@Entity('auth_asignation_user_rol')
export class AsignationUserRol {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.asignationUserRol)
  @JoinColumn({ name: 'usuario_id' })
  user: User;

  @ManyToOne(() => Rol, (rol) => rol.asignationUserRol)
  @JoinColumn({ name: 'rol_id' })
  rol: Rol;

  @ManyToMany(() => Register, register => register.assignment_user)
  registers: Register[];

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

  @DeleteDateColumn({ name: 'delete_at', type: 'timestamp', nullable: true })
  deleteAt: Date;

  constructor(data?: Partial<AsignationUserRol>) {
    if (data) Object.assign(this, data);
  }

  static create(
    dto: CreateUserRolInterface,
    userId: number
  ): AsignationUserRol {
    const asignationUserRol = new AsignationUserRol();
    asignationUserRol.user = dto.user;
    asignationUserRol.rol = dto.rol;
    asignationUserRol.create_user_id = userId;
    asignationUserRol.createAt = new Date();
    return asignationUserRol;
  }

  update(
    dto: Partial<CreateUserRolInterface>,
    userId: number
  ): AsignationUserRol {
    if (dto.user) this.user = dto.user;
    if (dto.rol) this.rol = dto.rol;
    this.update_user_id = userId;
    this.updateAt = new Date();
    return this;
  }
}
