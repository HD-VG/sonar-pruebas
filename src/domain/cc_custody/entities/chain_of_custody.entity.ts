/* eslint-disable prettier/prettier */
import { formatDate } from 'src/common/utils/date.utils';
import { Sampling, ReportInstance, ConfigurationVersion, Applicant, Transport } from 'src/domain/shared/index.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
@Entity('cc_custody')
export class ChainOfCustody {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  code_custody: string;

  @Column()
  laboratoryMB: boolean;

  @Column()
  laboratoryFQ: boolean;

  @Column()
  code_thermohygrometer: string;

  @Column()
  code_thermometer_m_m: string;

  @Column()
  code_thermometer: string;

  @Column()
  code_colorimeter: string;

  @Column({ nullable: true })
  initial_conservative: string;

  // @Column({ nullable: true })
  // configuration_version_id: number;

  @ManyToOne(() => ConfigurationVersion, { nullable: false })
  @JoinColumn({ name: 'configuration_version_id' })
  configurationVersion: ConfigurationVersion;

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

  @OneToMany(() => Sampling, (sampling) => sampling.chainOfCustody, { cascade: true })
  samplings: Sampling[];

  @OneToMany(() => ReportInstance, (report) => report.chainOfCustody, { cascade: true })
  reports: ReportInstance[];

  @OneToOne(() => Applicant, applicant => applicant.chainOfCustody, { cascade: true, nullable: true })
  applicant: Applicant;

  @OneToOne(() => Transport, transport => transport.chainOfCustody, { cascade: true, nullable: true })
  transport: Transport;

  constructor(data?: Partial<ChainOfCustody>) {
    if (data) Object.assign(this, data);
  }

  static create(
    dto: {
      laboratoryMB: boolean;
      laboratoryFQ: boolean;
      code_thermohygrometer: string;
      code_thermometer_m_m: string;
      code_thermometer: string;
      code_colorimeter: string;
      initial_conservative?: string;
    },
    userId: number,
    configurationVersion: ConfigurationVersion,
    sequence: number,
  ): ChainOfCustody {
    const entity = new ChainOfCustody();
    entity.code_custody = `DCCE - ${sequence}`;
    entity.laboratoryMB = dto.laboratoryMB;
    entity.laboratoryFQ = dto.laboratoryFQ;
    entity.code_thermohygrometer = dto.code_thermohygrometer.toUpperCase();
    entity.code_thermometer_m_m = dto.code_thermometer_m_m.toUpperCase();
    entity.code_thermometer = dto.code_thermometer.toUpperCase();
    entity.code_colorimeter = dto.code_colorimeter.toUpperCase();
    entity.initial_conservative = dto.initial_conservative?.toUpperCase();
    entity.configurationVersion = configurationVersion;
    entity.create_user_id = userId;
    entity.createAt = new Date();
    return entity;
  }

  updateData(
    dto: Partial<{
      laboratoryMB: boolean;
      laboratoryFQ: boolean;
      code_thermohygrometer: string;
      code_thermometer_m_m: string;
      code_thermometer: string;
      code_colorimeter: string;
      initial_conservative: string;
    }>,
    userId: number,
  ) {
    if (dto.laboratoryMB !== undefined)
      this.laboratoryMB = dto.laboratoryMB;
    if (dto.laboratoryFQ !== undefined)
      this.laboratoryFQ = dto.laboratoryFQ;
    if (dto.code_thermohygrometer)
      this.code_thermohygrometer = dto.code_thermohygrometer.toUpperCase();
    if (dto.code_thermometer_m_m)
      this.code_thermometer_m_m = dto.code_thermometer_m_m.toUpperCase();
    if (dto.code_thermometer)
      this.code_thermometer = dto.code_thermometer.toUpperCase();
    if (dto.code_colorimeter)
      this.code_colorimeter = dto.code_colorimeter.toUpperCase();
    if (dto.initial_conservative)
      this.initial_conservative = dto.initial_conservative.toUpperCase();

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

  isActive(): boolean {
    return this.deleteAt === null;
  }
  toResponse() {
    return {
      id: this.id,
      code_custody: this.code_custody,
      laboratoryMB: this.laboratoryMB,
      laboratoryFQ: this.laboratoryFQ,
      code_thermohygrometer: this.code_thermohygrometer,
      code_thermometer_m_m: this.code_thermometer_m_m,
      code_thermometer: this.code_thermometer,
      code_colorimeter: this.code_colorimeter,
      initial_conservative: this.initial_conservative,
      createAt: formatDate(this.createAt.toString()),
    };
  }
}
