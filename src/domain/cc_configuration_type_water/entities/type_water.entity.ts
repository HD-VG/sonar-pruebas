/* eslint-disable prettier/prettier */
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { ConfigurationUexp } from '../../shared/index.entity';
import { 
    CreateTypeWaterDto,
    UpdateTypeWaterDto
} from 'src/presentation/dtos/cc_configuration_type_water/index.dto'
import { formatDate } from 'src/common/utils/date.utils';
@Entity('cc_configuration_type_water')
export class ConfigurationTypeWater {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    definition: string;

    @Column()
    abbreviation: string;

    @OneToMany(() => ConfigurationUexp, (configurationUexp) => configurationUexp.cty_id, {
    eager: false,
    })
    configurationUexp: ConfigurationUexp[];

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

    constructor(data?: Partial<ConfigurationTypeWater>) {
        if (data) Object.assign(this, data);
    }

    static create(
        dto: CreateTypeWaterDto,
        userId: number
    ): ConfigurationTypeWater {
        const entity = new ConfigurationTypeWater();
        entity.name = dto.name.toUpperCase();
        entity.definition = dto.definition.toUpperCase();
        entity.abbreviation = dto.abbreviation.toUpperCase();
        entity.create_user_id = userId;
        entity.createAt = new Date();
        return entity;
    }

    update(
        dto: UpdateTypeWaterDto,
        userId: number
    ) {
        this.name = dto.name.toUpperCase();
        this.definition = dto.definition.toUpperCase();
        this.abbreviation = dto.abbreviation.toUpperCase();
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

    toResponse() {
        return {
            id: this.id,
            name: this.name,
            abbreviation: this.abbreviation,
            definition: this.definition,
            createAt: formatDate(this.createAt.toString()),
        }
    }
}
