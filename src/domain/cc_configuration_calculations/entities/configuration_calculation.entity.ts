/* eslint-disable prettier/prettier */
import { formatDate } from 'src/common/utils/date.utils';
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';

@Entity('cc_configuration_calculation')
export class ConfigurationCalculation {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'text', nullable: true })
    formula: string; // Fórmula en texto plano

    @Column({ nullable: true })
    instrument_used: string; // Herramienta utilizada

    @Column({ nullable: true })
    approved_by_apps: boolean;

    @Column()
    status_configuration: boolean;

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
        nullable: true,
    })
    updateAt: Date;

    @DeleteDateColumn({ name: 'delete_at', type: 'timestamp', nullable: true })
    deleteAt: Date;

    constructor(data?: Partial<ConfigurationCalculation>) {
        if (data) Object.assign(this, data);
    }

    static create(
        dto: {
            formula: string,
            instrument_used: string,
        },
        userId: number,
    ): ConfigurationCalculation {
        const entity = new ConfigurationCalculation();
        entity.formula = dto.formula;
        entity.instrument_used = dto.instrument_used.toUpperCase();
        entity.approved_by_apps = true;
        entity.status_configuration = true;
        entity.create_user_id = userId;
        entity.createAt = new Date();
        return entity;
    }

    update(
        dto: Partial<{
            formula: string;
            instrument_used: string;
            approved_by_apps: boolean;
            status_configuration: boolean;
        }>,
        userId: number,
    ) {
        if (dto.formula)
            this.formula = dto.formula;
        if (dto.instrument_used)
            this.instrument_used = dto.instrument_used.toUpperCase();
        this.approved_by_apps = dto.approved_by_apps;
        this.status_configuration = dto.status_configuration;
        this.update_user_id = userId;
        this.updateAt = new Date();
    }

    softDelete(userId: number) {
        if (this.deleteAt) {
            throw new Error('Este registro ya fue eliminado');
        }

        this.deleteAt = new Date();
        this.delete_user_id = userId;
        this.approved_by_apps = false;
        this.status_configuration = false;
    }

    desactive(userId: number) {
        this.update_user_id = userId;
        this.updateAt = new Date();
        this.status_configuration = false
    }

    active(userId: number) {
        this.update_user_id = userId;
        this.updateAt = new Date();
        this.status_configuration = true
    }

    desactiveApps(userId: number) {
        this.update_user_id = userId;
        this.updateAt = new Date();
        this.approved_by_apps = false
    }

    activeApps(userId: number) {
        this.update_user_id = userId;
        this.updateAt = new Date();
        this.approved_by_apps = true
    }

    get isActive(): boolean {
        return this.status_configuration;
    }


    toResponse() {
        return {
            id: this.id,
            formula: this.formula,
            instrument_used: this.instrument_used,
            approved_by_apps: this.approved_by_apps,
            status_configuration: this.status_configuration,
            createAt: formatDate(this.createAt.toString()),
        }
    }

}
