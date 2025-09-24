/* eslint-disable prettier/prettier */
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { CreateWaterDto, UpdateWaterDto } from 'src/presentation/dtos/ag_water/index.dto';
import { formatDate } from 'src/common/utils/date.utils';

@Entity('ag_water')
export class Water {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ type: 'decimal', precision: 12, scale: 8 })
    basic_coste: number;

    @Column({ nullable: true })
    height: number;

    @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
    cohefficient_discharge: number;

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
        nullable: true })
    deleteAt: Date;


    constructor(data?:Partial<Water>){
        if(data) Object.assign(this, data);
    }
    static create(dto: CreateWaterDto, userId: number ):Water{
        const entities = new Water();
        entities.name = dto.name.toUpperCase();
        entities.basic_coste = dto.basic_coste;
        entities.height = dto.height;
        entities.cohefficient_discharge = dto.cohefficient_discharge;
        entities.create_user_id = userId;
        entities.createAt = new Date();
        return entities;
    }
    update(dto: UpdateWaterDto, userId){
        this.name = dto.name.toUpperCase() ?? this.name;
        this.basic_coste = dto.basic_coste ?? this.basic_coste;
        this.height = dto.height ?? this.height;
        this.cohefficient_discharge = dto.cohefficient_discharge ?? this.cohefficient_discharge;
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
            basic_coste: this.basic_coste,
            height: this.height,
            cohefficient_discharge: this.cohefficient_discharge,
            create_user_id: this.create_user_id,
            createAt: formatDate(this.createAt.toString()),
        }
    }
}
