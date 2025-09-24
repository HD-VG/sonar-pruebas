/* eslint-disable prettier/prettier */
import { formatTime } from 'src/common/utils/date.utils';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('cc_report_template')
export class ReportTemplate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  code_custody: string;

  @Column()
  type_code: string;

  @Column()
  code_report: string;

  @Column()
  name: string;

  @Column({ type: 'jsonb' })
  expected_parameters: string[];

  @Column({ default: false })
  status_report: boolean;

  @Column({ nullable: true })
  create_user_id: number;

  @Column({ nullable: true })
  update_user_id: number;

  @Column({ nullable: true })
  delete_user_id: number;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createAt: Date;

  @UpdateDateColumn({ name: 'update_at', type: 'timestamp', nullable: true })
  updateAt: Date;

  @DeleteDateColumn({ name: 'delete_at', type: 'timestamp', nullable: true })
  deleteAt: Date;

  constructor(data?: Partial<ReportTemplate>) {
    if (data) Object.assign(this, data);
  }

  static create(
    dto: { code_custody: string, type_code: string; code_report: string, name: string; expected_parameters: string[]; status_report: boolean },
    userId: number
  ): ReportTemplate {
    return new ReportTemplate({
      ...dto,
      create_user_id: userId,
      createAt: new Date(),
    });
  }

  update(
    dto: Partial<{ code_custody: string, type_code: string; code_report: string, name: string; expected_parameters: string[]; status_report: boolean }>,
    userId: number
  ): void {
    if (dto.code_custody !== undefined) this.code_custody = dto.code_custody;
    if (dto.type_code !== undefined) this.type_code = dto.type_code;
    if (dto.code_report !== undefined) this.code_report = dto.code_report;
    if (dto.name !== undefined) this.name = dto.name;
    if (dto.expected_parameters !== undefined) this.expected_parameters = dto.expected_parameters;
    if (dto.status_report !== undefined) this.status_report = dto.status_report;
    this.update_user_id = userId;
    this.updateAt = new Date();
  }

  softDelete(userId: number): void {
    this.delete_user_id = userId;
    this.deleteAt = new Date();
  }

  toResponse() {
    return {
      id: this.id,
      code_custody: this.code_custody.toUpperCase(),
      type_code: this.type_code.toUpperCase(),
      code_report: this.code_report.toUpperCase(),
      name: this.name.toUpperCase(),
      expected_parameters: this.expected_parameters,
      status_report: this.status_report,
      created_at: formatTime(this.createAt.toString()),
      updated_at: formatTime(this.updateAt.toString()),
    };
  }
}

