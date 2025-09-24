/* eslint-disable prettier/prettier */
import { formatDate } from 'src/common/utils/date.utils';
import {
  Sampling,
  ConfigurationCalculation
} from 'src/domain/shared/index.entity';
import { 
  CreateTestResultDto,
  UpdateTestResultDto
} from 'src/presentation/dtos/cc_test_result/index.dto';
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

@Entity('cc_test_result')
export class TestResult {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  parameter: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  value_a: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  value_b: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  average: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  result: number;

  @Column({ default: false })
  used_formula: boolean;

  @ManyToOne(() => ConfigurationCalculation, { nullable: true })
  @JoinColumn({ name: 'configuration_id' })
  configuration: ConfigurationCalculation;

  @ManyToOne(() => Sampling, (sampling) => sampling.testResults)
  @JoinColumn({ name: 'sampling_id' })
  sampling: Sampling;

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
    nullable: true,
  })
  deleteAt: Date;

  constructor(data?: Partial<TestResult>) {
    if (data) Object.assign(this, data);
  }

  static create(
    dto: CreateTestResultDto,
    userId: number,
    sampling: Sampling,
    config: ConfigurationCalculation | null,
    average: number,
    result: number,
    used_formula: boolean,
  ): TestResult {
    return new TestResult({
      parameter: dto.parameter,
      value_a: dto.value_a,
      value_b: dto.value_b,
      average,
      result,
      used_formula,
      configuration: config,
      sampling,
      create_user_id: userId,
      createAt: new Date(),
    });
  }

  update(dto: UpdateTestResultDto, userId: number): void {
    this.parameter = dto.parameter ?? this.parameter
    this.value_a = dto.value_a ?? this.value_a
    this.value_b = dto.value_b ?? this.value_b
    // la config y sampling del repo-service
    this.update_user_id = userId;
    this.updateAt = new Date();
  }

  softDelete(user_id: number): void {
    this.delete_user_id = user_id;
    this.deleteAt = new Date();
  }

  toResponse() {
    return {
      id: this.id,
      parameter: this.parameter,
      value_a: this.value_a,
      value_b: this.value_b,
      average: this.average,
      result: this.result,
      used_formula: this.used_formula,
      createAt: formatDate(this.createAt.toString()),
      configuration_id: this.configuration?.id,
    };
  }
}
