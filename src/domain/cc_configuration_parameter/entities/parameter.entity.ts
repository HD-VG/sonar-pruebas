/* eslint-disable prettier/prettier */
import { formatDate } from 'src/common/utils/date.utils';
import { ConfigurationLimit } from 'src/domain/cc_configuration_limit/entities/limit.entity';
import { 
  CreateParameterDto,
  UpdateParameterDto
} from 'src/presentation/dtos/cc_configuration_parameter/index-parameter.dto'
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('cc_configuration_parameter')
export class ConfigurationParameter {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  unit: string;

  @Column()
  test_method: string;

  @Column()
  test_code: string;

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

  //relacion parametros 1-N limites
  @OneToMany(() => ConfigurationLimit, (limit) => limit.parameter)
  limits: ConfigurationLimit[];

  constructor(data?: Partial<ConfigurationParameter>) {
    if (data) Object.assign(this, data);
  }
  static create(dto: CreateParameterDto, userId: number): ConfigurationParameter {
    const entities = new ConfigurationParameter();
    entities.name = dto.name.toUpperCase();
    entities.unit = dto.unit.toUpperCase();
    entities.test_method = dto.test_method.toUpperCase();
    entities.test_code = dto.test_code.toUpperCase();
    entities.create_user_id = userId;
    entities.createAt = new Date();
    return entities;
  }
  update(dto: UpdateParameterDto, userId: number) {
    this.name = dto.name.toUpperCase();
    this.unit = dto.unit.toUpperCase();
    this.test_method = dto.test_method.toUpperCase();
    this.test_code = dto.test_code.toUpperCase();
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
      name: this.name,
      unit: this.unit,
      test_method: this.test_method,
      test_code: this.test_code,
      createAt: formatDate(this.createAt.toString()),
    };
  }
}
