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
import {
  ReportTemplate,
  ChainOfCustody,
} from 'src/domain/shared/index.entity';
import { formatDate } from 'src/common/utils/date.utils';
import { TestType } from '../enum/test_type'
import { WaterTypeCode } from '../enum/water_code'

@Entity('cc_report_instance')
export class ReportInstance {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code_custody: string;

  @Column()
  report_code: string;

  @Column()
  report_year: number;

  @Column({
    nullable: true,
    type: 'enum',
    enum: TestType,
  })
  test_type: string;

  @Column({
    nullable: true,
    type: 'enum',
    enum: WaterTypeCode,
  })
  water_code: string;

  @Column({ nullable: true })
  test_registration_code: string;

  @ManyToOne(() => ReportTemplate)
  @JoinColumn({ name: 'template_id' })
  template: ReportTemplate;

  @Column({ type: 'jsonb', nullable: true })
  summary: object;

  @Column({ nullable: true })
  status_report: string;

  @ManyToOne(() => ChainOfCustody, (chainOfCustody) => chainOfCustody.reports)
  @JoinColumn({ name: 'custody_id' })
  chainOfCustody: ChainOfCustody;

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

  constructor(data?: Partial<ReportInstance>) {
    if (data) Object.assign(this, data);
  }

  static create(
    dto: {
      code_custody: string,
      report_code: string,
      report_year: number,
      test_type: string,
      test_registration_code: string,
      water_code: string,
      summary: object,
      status_report: string
    },
    chainOfCustody: ChainOfCustody,
    userId: number,
  ): ReportInstance {
    return new ReportInstance({
      ...dto,
      chainOfCustody,
      create_user_id: userId,
      createAt: new Date()
    })
  }

  softDelete(userId: number): void {
    this.delete_user_id = userId;
    this.deleteAt = new Date();
  }

  toResponse() {
    return {
      id: this.id,
      code_custody: this.code_custody.toUpperCase(),
      report_code: this.report_code.toUpperCase(),
      report_year: this.report_year,
      test_type: this.test_type.toUpperCase(),
      water_code: this.water_code.toUpperCase(),
      test_registration_code: this.test_registration_code,
      status_report: this.status_report,
      summary: this.summary,
      created_at: formatDate(this.createAt.toString()),
      updated_at: this.updateAt ? formatDate(this.updateAt.toString()) : null,
    };
  }
}
