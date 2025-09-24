/* eslint-disable prettier/prettier */
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    OneToOne,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { ChainOfCustody } from 'src/domain/cc_custody/entities/chain_of_custody.entity'
import { formatDate } from 'src/common/utils/date.utils';

@Entity('cc_applicant')
export class Applicant {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    entity_name: string;

    @Column()
    location: string;

    @Column()
    reference_person: string;

    @Column()
    phone: string;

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

    @OneToOne(() => ChainOfCustody)
    @JoinColumn({ name: 'custody_id' })
    chainOfCustody: ChainOfCustody;

    constructor(data?: Partial<Applicant>) {
        if (data) Object.assign(this, data);
    }

    static create(
        dto: {
            entity_name: string,
            location: string,
            reference_person: string,
            phone: string,
        },
        chainOfCustody: ChainOfCustody,
        userId: number,
    ): Applicant {
        const entity = new Applicant();
        entity.entity_name = dto.entity_name;
        entity.location = dto.location.toUpperCase();
        entity.reference_person = dto.reference_person.toUpperCase();
        entity.phone = dto.phone;
        entity.create_user_id = userId;
        entity.chainOfCustody = chainOfCustody;
        entity.createAt = new Date();
        return entity;
    }

    update(
        dto: Partial<{
            entity_name: string;
            location: string;
            reference_person: string;
            phone: string;
        }>,
        userId: number,
    ) {
        if (dto.entity_name)
            this.entity_name = dto.entity_name.toUpperCase();
        if (dto.location)
            this.location = dto.location.toUpperCase();
        if (dto.reference_person)
            this.reference_person = dto.reference_person;
        if (dto.phone)
            this.phone = dto.phone;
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

    toResponse() {
        return {
            id: this.id,
            entity_name: this.entity_name,
            location: this.location,
            reference_person: this.reference_person,
            phone: this.phone,
            createAt: formatDate(this.createAt.toString()),
        }
    }

}
