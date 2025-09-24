/* eslint-disable prettier/prettier */
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { CreateRecurringDto, UpdateRecurringDto } from 'src/presentation/dtos/ag_recurring/index.dto';
import { formatDate } from 'src/common/utils/date.utils';

@Entity('ag_recurring')
export class Recurring {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ type: 'decimal', precision: 12, scale: 8 })
    basic_coste: number;

    @Column({ name: 'created_user_id',nullable: true })
    create_user_id: number;

    @Column({ name: 'update_user_id', nullable: true })
    update_user_id: number;

    @Column({ name: 'delete_user_id',nullable: true })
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

    constructor(data?:Partial<Recurring>){
    if(data) Object.assign(this, data);
    }
    static create(dto:CreateRecurringDto, userId: number ):Recurring{
    const entities = new Recurring();
    entities.name = dto.name.toUpperCase();
    entities.basic_coste = dto.basic_coste;
    entities.create_user_id = userId;
    entities.createAt = new Date();
    return entities;
    }
    update(dto: UpdateRecurringDto, userId:number){
    this.name = dto.name.toUpperCase() ?? this.name;
    this.basic_coste = dto.basic_coste;
    this.update_user_id = userId;
    this.updateAt = new Date();
    return this;
    }
    delete(userId : number){
    this.delete_user_id= userId;
    this.deleteAt = new Date();
    return this;
    }
    getResponse(){
    return  {
        id: this.id,
        name: this.name,
        basic_coste: this.basic_coste,
        create_user_id: this.create_user_id,
        createAt : formatDate(this.createAt.toString())
    }
    }
}
