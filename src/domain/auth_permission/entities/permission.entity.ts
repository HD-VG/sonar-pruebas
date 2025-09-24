/* eslint-disable prettier/prettier */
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
import { CreatePermissionDto } from 'src/presentation/dtos/auth_permission/index.dto'

@Entity('auth_permissions')
export class Permission {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @OneToMany(() => AsignationRolPermission, (asignationRolPermission) => asignationRolPermission.permission, {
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

    constructor(data?: Partial<Permission>) {
        if (data) Object.assign(this, data);
    }

    static create(
        createPermissionDto: CreatePermissionDto, 
        create_user_id: number,
    ): Permission {
        const permission = new Permission();
        permission.name = createPermissionDto.name;
        permission.create_user_id = create_user_id;
        return permission;
    }
    
}
