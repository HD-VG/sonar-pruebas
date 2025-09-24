/* eslint-disable prettier/prettier */
import { formatDate } from 'src/common/utils/date.utils';
import { ConfigurationParameter } from 'src/domain/cc_configuration_parameter/entities/parameter.entity';
import { ConfigurationStandard } from 'src/domain/cc_configuration_standard/entities/standard.entity';
import { 
  CreateLimitDto,
  UpdateLimitDto
} from 'src/presentation/dtos/cc_configuration_limit/index-limit.dto';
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

@Entity('cc_configuration_limit')
export class ConfigurationLimit {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'decimal', nullable: true, default: null })
  min_value: number;

  @Column({ type: 'decimal', nullable: true, default: null })
  max_value: number;

  @Column({ type: 'decimal', nullable: true, default: null })
  absolute_value: number;

  @Column({ nullable: true, default: null })
  conditional_value: string;

  @Column({ nullable: true, default: null })
  special_condition: string;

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

  // relación limites N-1 normativa.
  @ManyToOne(() => ConfigurationStandard, (standard) => standard.limits)
  @JoinColumn({ name: 'standard_id' }) // llave foranea
  standard: ConfigurationStandard;

  // relación limites N-1 parametro.
  @ManyToOne(() => ConfigurationParameter, (parameter) => parameter.limits)
  @JoinColumn({ name: 'parameter_id' }) //llave foranea
  parameter: ConfigurationParameter;

  constructor(data?: Partial<ConfigurationParameter>) {
    if (data) Object.assign(this, data);
  }

  static create(
    dto: CreateLimitDto,
    parameter: ConfigurationParameter,
    standard: ConfigurationStandard,
    userId: number,
  ): ConfigurationLimit {
    const entities = new ConfigurationLimit();
    entities.min_value = dto.min_value;
    entities.max_value = dto.max_value;
    entities.absolute_value = dto.absolute_value;
    entities.conditional_value = dto.conditional_value;
    entities.special_condition = dto.special_condition;
    entities.parameter = parameter;
    entities.standard = standard;
    entities.create_user_id = userId;
    entities.createAt = new Date();
    return entities;
  }
  update(dto: UpdateLimitDto, userId: number) {
    this.min_value = dto.min_value;
    this.max_value = dto.max_value;
    this.absolute_value = dto.absolute_value;
    this.conditional_value = dto.conditional_value;
    this.special_condition = dto.special_condition;
    this.update_user_id = userId;
    this.updateAt = new Date();
  }

  delete(user: number) {
    this.delete_user_id = user;
    this.deleteAt = new Date();
  }

  list() {
    return {
      id: this.id,
      min_value: this.min_value,
      max_value: this.max_value,
      absolute_value: this.absolute_value,
      conditional_value: this.conditional_value,
      special_condition: this.special_condition,
      standard: this.standard,
      parameter: this.parameter,
      createAt: formatDate(this.createAt.toString()),
    };
  }
}
