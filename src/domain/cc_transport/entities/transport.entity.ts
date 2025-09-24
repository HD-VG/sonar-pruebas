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
import { CreateTransportDto, UpdateTransportDto } from 'src/presentation/dtos/cc_transport/index.dto'
import { formatDate, formatDateWithoutTime, formatTime } from 'src/common/utils/date.utils';

@Entity('cc_transport')
export class Transport {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    responsable: string;

    @Column()
    user_id: number;

    @Column()
    distance_traveled: string;

    @Column()
    conservative_arrival_stretch: string;

    @Column()
    maximum_stretch: string;

    @Column()
    init_date: Date;

    @Column()
    end_date: Date

    @Column()
    init_time: string

    @Column()
    end_time: string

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

    constructor(data?: Partial<Transport>) {
        if (data) Object.assign(this, data);
    }

    static create(
    dto: CreateTransportDto,
    user_id: number,
    chainOfCustody: ChainOfCustody,
  ): Transport {
    return new Transport({
      responsable: dto.responsable.toUpperCase(),
      user_id: user_id,
      create_user_id: user_id,
      distance_traveled: dto.distance_traveled.toUpperCase(),
      conservative_arrival_stretch: dto.conservative_arrival_stretch.toUpperCase(),
      maximum_stretch: dto.maximum_stretch.toUpperCase(),
      init_date: dto.init_date,
      end_date: dto.end_date,
      init_time: dto.init_time,
      end_time: dto.end_time,
      createAt: new Date(),
      chainOfCustody: chainOfCustody,
    });
  }

  update(dto: UpdateTransportDto, user_id: number): void {
    if (dto.responsable !== undefined) {
      this.responsable = dto.responsable.toUpperCase();
    }
    if (dto.distance_traveled !== undefined) {
      this.distance_traveled = dto.distance_traveled.toUpperCase();
    }
    if (dto.conservative_arrival_stretch !== undefined) {
      this.conservative_arrival_stretch = dto.conservative_arrival_stretch.toUpperCase();
    }
    if (dto.maximum_stretch !== undefined) {
      this.maximum_stretch = dto.maximum_stretch.toUpperCase();
    }
    if (dto.init_date !== undefined) {
      this.init_date = dto.init_date;
    }
    if (dto.end_date !== undefined) {
      this.end_date = dto.end_date;
    }
    if (dto.init_time !== undefined) {
      this.init_time = dto.init_time;
    }
    if (dto.end_time !== undefined) {
      this.end_time = dto.end_time;
    }

    this.update_user_id = user_id;
    this.updateAt = new Date();
  }

  softDelete(user_id: number): void {
    this.delete_user_id = user_id;
    this.deleteAt = new Date();
  }

  toResponse() {
    return {
      id: this.id,
      responsable: this.responsable,
      distance_traveled: this.distance_traveled,
      conservative_arrival_stretch: this.conservative_arrival_stretch,
      maximum_stretch: this.maximum_stretch,
      init_date: formatDateWithoutTime(this.init_date.toString()),
      end_date: formatDateWithoutTime(this.end_date.toString()),
      init_time: formatTime(this.init_time.toString()),
      end_time: formatTime(this.end_time.toString()),
      createAt: formatDate(this.createAt.toString()),
      updateAt: formatDate(this.updateAt.toString()),
    };
  }

}