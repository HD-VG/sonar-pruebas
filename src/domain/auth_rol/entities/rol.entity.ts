/* eslint-disable prettier/prettier */
import { AsignationUserRol } from 'src/domain/auth_asignation_user_rol/entities/asignacion_user_rol.entity';
import { AsignationRolPermission } from 'src/domain/auth_asignation_rol_permision/entities/asignation_rol_permission.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('auth_rol')
export class Rol {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;
  
  @Column({ type: 'decimal', precision: 16, scale: 8 , nullable: true })
  monthly_basic: number;

  @OneToMany(() => AsignationUserRol, (asignationUserRol) => asignationUserRol.rol, {
    eager: false,
  })
  asignationUserRol: AsignationUserRol[];

  @OneToMany(() => AsignationRolPermission, (asignationRolPermission) => asignationRolPermission.rol, {
    eager: false,
  })
  asignationRolPermission: AsignationRolPermission[];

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

  constructor(data?: Partial<Rol>) {
    if (data) Object.assign(this, data);
  }

  static create(
    name: string,
    userId: number
  ): Rol {
    const entity = new Rol();
    entity.name = name;
    entity.create_user_id = userId;
    entity.createAt = new Date();
    entity.updateAt = new Date();
    return entity;
  }

  update(
    name: string,
    userId: number
  ) {
    this.name = name;
    this.update_user_id = userId;
    this.updateAt = new Date();
  }

  solfDelete(
    userId: number
  ) {
    if (this.deleteAt) {
      throw new Error('Este registro ya fue eliminado');
    }
    this.delete_user_id = userId;
    this.deleteAt = new Date();
  }
}
