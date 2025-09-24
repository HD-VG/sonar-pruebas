/* eslint-disable prettier/prettier */
import { Rol } from 'src/domain/auth_rol/entities/rol.entity';
import { Permission } from 'src/domain/auth_permission/entities/permission.entity';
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
import { CreateRolPermissionInterface } from 'src/application/auth_rol/interface/create-rol-permission.interface';
@Entity('auth_asignation_rol_permission')
export class AsignationRolPermission {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Rol, (rol) => rol.asignationRolPermission)
  @JoinColumn({ name: 'rol_id' })
  rol: Rol;

  @ManyToOne(
    () => Permission,
    (permission) => permission.asignationRolPermission,
  )
  @JoinColumn({ name: 'permission_id' })
  permission: Permission;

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

  constructor(data?: Partial<AsignationRolPermission>) {
    if (data) Object.assign(this, data);
  }

  static create(
    dto: CreateRolPermissionInterface,
    userId: number
  ): AsignationRolPermission {
    const asignationRolPermission = new AsignationRolPermission();
    asignationRolPermission.rol = dto.rol;
    asignationRolPermission.permission = dto.permission;
    asignationRolPermission.create_user_id = userId;
    asignationRolPermission.createAt = new Date();
    return asignationRolPermission;
  }

  update(
    dto: Partial<CreateRolPermissionInterface>,
    userId: number
  ) {
    this.rol = dto.rol || this.rol;
    this.permission = dto.permission || this.permission;
    this.update_user_id = userId;
    this.updateAt = new Date();
  }
}
