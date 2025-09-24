/* eslint-disable prettier/prettier */
import { AsignationUserRol } from 'src/domain/auth_asignation_user_rol/entities/asignacion_user_rol.entity';
import { CreateUserInterface, UpdateUserInterface } from 'src/application/auth_user/interface/index.interface';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('auth_user')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  username: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @OneToMany(() => AsignationUserRol, (asignationUserRol) => asignationUserRol.user, {
    eager: false,
  })
  asignationUserRol: AsignationUserRol[];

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

  constructor(data?: Partial<User>) {
    if (data) Object.assign(this, data);
  }

  static create(
    createUser: CreateUserInterface,
    userId: number
  ): User {
    const user = new User();
    user.name = createUser.name.toString();
    user.username = createUser.username;
    user.email = createUser.email;
    user.password = createUser.password;
    user.create_user_id = userId;
    user.createAt = new Date();
    return user;
  }

  update(
    updateDto: Partial<UpdateUserInterface>,
    userId: number
  ) {
    if (updateDto.name) {
      this.name = updateDto.name.toString();
    }
    if (updateDto.username) {
      this.username = updateDto.username;
    }
    if (updateDto.email) {
      this.email = updateDto.email;
    }
    if (updateDto.password) {
      this.password = updateDto.password;
    }
    this.update_user_id = userId;
    this.updateAt = new Date();
  }

  softDelete(userId: number) {
    if (this.deleteAt) {
      throw new Error('Este registro ya fue eliminado');
    }

    this.deleteAt = new Date();
    this.delete_user_id = userId;
  }
}
