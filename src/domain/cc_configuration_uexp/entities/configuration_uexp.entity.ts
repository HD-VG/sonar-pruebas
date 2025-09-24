/* eslint-disable prettier/prettier */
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
import { ConfigurationTypeWater } from '../../shared/index.entity';
import { 
    CreateConfigurationUexpDto,
    UpdateConfigurationUexpDto
} from 'src/presentation/dtos/cc_configuration_uexp/index.dto'
import { formatDate } from 'src/common/utils/date.utils';
@Entity('cc_configuration_uexp')
export class ConfigurationUexp {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'decimal', nullable: true, default: null })
    min_value: number;

    @Column({ type: 'decimal', nullable: true, default: null })
    max_value: number;

    @Column({ type: 'decimal', nullable: true, default: null })
    ld: number;

    @Column({ type: 'decimal', nullable: true, default: null })

    @Column({ type: 'text' })
    formula: string;

    @ManyToOne(() => ConfigurationTypeWater, (cty_id) => cty_id.configurationUexp)
    @JoinColumn({ name: 'configuration_type_water_id' })
    cty_id: ConfigurationTypeWater;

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

    @DeleteDateColumn({
        name: 'delete_at',
        type: 'timestamp',
        nullable: true
    })
    deleteAt: Date;

    constructor(data?: Partial<ConfigurationUexp>) {
        if (data) Object.assign(this, data);
    }

    static create(
        dto: CreateConfigurationUexpDto,
        userId: number
    ): ConfigurationUexp {
        const entity = new ConfigurationUexp();
        entity.min_value = dto.min_value;
        entity.max_value = dto.max_value;
        entity.ld = dto.ld;
        entity.create_user_id = userId;
        entity.createAt = new Date();
        return entity;
    }

    update(
        dto: UpdateConfigurationUexpDto,
        userId: number
    ) {
        this.min_value = dto.min_value;
        this.max_value = dto.max_value;
        this.ld = dto.ld;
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

    toResponse(){
        return {
            id: this.id,
            min_value: this.min_value,
            max_value: this.max_value,
            ld: this.ld,
            createAt: formatDate(this.createAt.toString())
        }
    }
}
