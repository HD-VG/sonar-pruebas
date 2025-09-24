/* eslint-disable prettier/prettier */
import { CreateConfigurationUtilDto, UpdateConfigurationUtilDto } from 'src/presentation/dtos/ag_configuration_utils/index.dto';

import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    ManyToMany,
} from 'typeorm';
import { formatDate } from 'src/common/utils/date.utils';
import { Register } from 'src/domain/ag_register/entities/register.entity';
@Entity('ag_configuration_utils')
export class ConfigurationUtil {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ type: 'decimal', precision: 16, scale: 8 })
    basic_coste_hour: number;

    @Column({ nullable: true })
    create_user_id: number;

    @Column({ nullable: true })
    update_user_id: number;

    @Column({ nullable: true })
    delete_user_id: number;

    @ManyToMany(() => Register, (register) => register.configurationUtil)
    registers: Register[];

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
    constructor (data?: Partial<ConfigurationUtil>){
        if(data) Object.assign(this,data);
    }
    static create(dto:CreateConfigurationUtilDto,userId: number){
        const entities = new ConfigurationUtil();
        entities.name = dto.name.toUpperCase();
        entities.basic_coste_hour = dto.basic_coste_hour;
        entities.create_user_id = userId;
        entities.createAt = new Date();
        return entities;
    }
    update(dto: UpdateConfigurationUtilDto,userId: number){
        this.name = dto.name.toUpperCase() ?? this.name;
        this.basic_coste_hour = dto.basic_coste_hour ?? this.basic_coste_hour;
        this.update_user_id = userId;
        this.updateAt = new Date();
        return this;
    }
    delete(user : number){
        this.delete_user_id= user;
        this.deleteAt = new Date();
        return this;
    }
    getResponse(){
        return  {
            id: this.id,
            name: this.name,
            basic_coste_hour: this.basic_coste_hour,
            create_user_id: this.create_user_id,
            createAt : formatDate(this.createAt.toString())
        }
    }
}
