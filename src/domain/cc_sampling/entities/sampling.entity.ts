/* eslint-disable prettier/prettier */
import {
    Column,
    CreateDateColumn,
    DeleteDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
} from 'typeorm';
import { Technique } from '../enum/technique.enum'
import { 
    ChainOfCustody,
    TestResult
} from 'src/domain/shared/index.entity';
import { CreateSamplingDto, UpdateSamplingDto } from 'src/presentation/dtos/cc_sampling/index.dto';
import { formatDate, formatDateWithoutTime, formatTime } from 'src/common/utils/index.utils';

@Entity('cc_sampling')
export class Sampling {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: true })
    type_code: string;

    @Column({ nullable: true })
    sample_code: string;

    @Column({ nullable: true })
    description: string;

    @Column({ nullable: true })
    source_of_supply: string;

    @Column({ nullable: true })
    quantity: number

    @Column({ nullable: true })
    sample_location: string;

    @Column({ nullable: true })
    sample_point: string;

    @Column({ nullable: true })
    coordinatesX: string;

    @Column({ nullable: true })
    coordinatesY: string;

    @Column({
        nullable: true,
        type: 'enum',
        enum: Technique,
        default: Technique.SIMPLE
    })
    sampling_technique: Technique;

    @Column({ nullable: true })
    sampling_technique_m: string;

    @Column({ nullable: true })
    status_ph: boolean;

    @Column({ nullable: true })
    status_clr: boolean;

    @Column({
        nullable: true,
        type: 'decimal',
        precision: 5,
        scale: 2
    })
    ci_res_a: number;

    @Column({
        nullable: true,
        type: 'decimal',
        precision: 5,
        scale: 2
    })
    ci_res_b: number;

    @Column({
        nullable: true,
        type: 'decimal',
        precision: 5,
        scale: 2
    })
    cond_amb_t: number;

    @Column({
        nullable: true,
        type: 'decimal',
        precision: 5,
        scale: 2
    })
    cond_amb_h: number;

    @Column({ nullable: true })
    sampling_day: Date;

    @Column({ nullable: true })
    sampling_time: string;

    @Column({
        type: 'jsonb',
        nullable: true,
        default: '[]'
    })
    sampling_conditions: string[]; // REVISAR

    @Column({ nullable: true })
    sampling_aceptation: string;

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

    @ManyToOne(() => ChainOfCustody, (chainOfCustody) => chainOfCustody.samplings)
    @JoinColumn({ name: 'custody_id' })
    chainOfCustody: ChainOfCustody;

    @OneToMany(() => TestResult, test => test.sampling, { cascade: true, nullable: true })
    testResults: TestResult[];

    constructor(data?: Partial<Sampling>) {
        if (data) Object.assign(this, data);
    }

    static create(dto: CreateSamplingDto, userId: number, sampleCode: string, chain: ChainOfCustody): Sampling {
        const sampling = new Sampling();

        sampling.type_code = dto.sample_code;
        sampling.sample_code = sampleCode;
        sampling.description = dto.description;
        sampling.source_of_supply = dto.source_of_supply;
        sampling.quantity = dto.quantity;
        sampling.sample_location = dto.sample_location;
        sampling.sample_point = dto.sample_point;
        sampling.coordinatesX = dto.coordinatesX;
        sampling.coordinatesY = dto.coordinatesY;
        sampling.sampling_technique = dto.sampling_technique;
        sampling.sampling_technique_m = dto.sampling_technique_m;
        sampling.status_ph = dto.status_ph;
        sampling.status_clr = dto.status_clr;
        sampling.ci_res_a = dto.ci_res_a;
        sampling.ci_res_b = dto.ci_res_b;
        sampling.cond_amb_t = dto.cond_amb_t;
        sampling.cond_amb_h = dto.cond_amb_h;
        sampling.sampling_day = dto.sampling_day;
        sampling.sampling_time = dto.sampling_time;
        sampling.create_user_id = userId;
        sampling.createAt = new Date();
        sampling.chainOfCustody = chain;

        return sampling;
    }

    edit(dto: UpdateSamplingDto, userId: number) {
        this.description = dto.description;
        this.source_of_supply = dto.source_of_supply;
        this.quantity = dto.quantity;
        this.sample_location = dto.sample_location;
        this.sample_point = dto.sample_point;
        this.coordinatesX = dto.coordinatesX;
        this.coordinatesY = dto.coordinatesY;
        this.sampling_technique = dto.sampling_technique;
        this.sampling_technique_m = dto.sampling_technique_m;
        this.status_ph = dto.status_ph;
        this.status_clr = dto.status_clr;
        this.ci_res_a = dto.ci_res_a;
        this.ci_res_b = dto.ci_res_b;
        this.cond_amb_t = dto.cond_amb_t;
        this.cond_amb_h = dto.cond_amb_h;
        this.sampling_day = dto.sampling_day;
        this.sampling_time = dto.sampling_time;
        this.update_user_id = userId;
        this.updateAt = new Date();
    }

    softDelete(userId: number) {
        this.delete_user_id = userId;
        this.deleteAt = new Date();
    }

    toResponse() {
        return {
            id: this.id,
            sample_code: this.sample_code,
            description: this.description,
            source_of_supply: this.source_of_supply,
            quantity: this.quantity,
            sample_location: this.sample_location,
            sample_point: this.sample_point,
            coordinatesX: this.coordinatesX,
            coordinatesY: this.coordinatesY,
            sampling_technique: this.sampling_technique,
            sampling_technique_m: this.sampling_technique_m,
            status_ph: this.status_ph,
            ci_res_a: this.ci_res_a,
            status_clr: this.status_clr,
            ci_res_b: this.ci_res_b,
            cond_amb_t: this.cond_amb_t,
            cond_amb_h: this.cond_amb_h,
            sampling_day: this.sampling_day ? formatDateWithoutTime(this.sampling_day.toString()) : null,
            sampling_time: this.sampling_time ? formatTime(this.sampling_time) : null,
            createAt: this.createAt ? formatDate(this.createAt.toString()) : null,
            updateAt: this.updateAt ? formatDate(this.updateAt.toString()) : null,
            sampling_conditions: this.sampling_conditions ?? null,
            sampling_aceptation: this.sampling_aceptation ?? null,
        };
    }
}
