/* eslint-disable prettier/prettier */
import { formatDate } from "src/common/utils/date.utils";
import { Register } from "src/domain/ag_register/entities/register.entity";
import { CreateRegisterPictureDto } from "src/presentation/dtos/ag_register_picture/create-register_picture.dto";
import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    DeleteDateColumn,
    ManyToOne,
    JoinColumn,
} from "typeorm";

@Entity('ag_register_picture')
export class RegisterPicture {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    pictureUrl: string;

    @ManyToOne(() => Register, register => register.registerPictures, { nullable: false })
    @JoinColumn({ name: 'register_id' })
    register: Register;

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
        nullable: true
    })
    deleteAt: Date;

    constructor(data?: Partial<RegisterPicture>) {
        if (data) Object.assign(this, data);
    }
    static create(dto: CreateRegisterPictureDto, register ,userId: number): RegisterPicture {
        const entities = new RegisterPicture();
        entities.pictureUrl = dto.pictureUrl;
        entities.register = register;
        entities.create_user_id = userId;
        entities.createAt = new Date()
        return entities;
    }

    delete(user: number) {
        this.delete_user_id = user;
        this.deleteAt = new Date();
        return this
    }

    getResponse() {
        return {
            id: this.id,
            pictureUrl: this.pictureUrl,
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
            createAt: formatDate(this.createAt.toString()),
        }
    }
}
