/* eslint-disable prettier/prettier */
import { formatDate } from 'src/common/utils/date.utils';
import { ConfigurationLimit } from 'src/domain/cc_configuration_limit/entities/limit.entity';
import {
  CreateStandardDto,
  UpdateStandardDto
} from 'src/presentation/dtos/cc_configuration_standard/index-standard.dto';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('cc_configuration_standard')
export class ConfigurationStandard {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  type: string;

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

  // reacion standard 1-N limites
  @OneToMany(() => ConfigurationLimit, (limit) => limit.standard)
  limits: ConfigurationLimit[];

  constructor(data?: Partial<ConfigurationStandard>) {
    if (data) Object.assign(this, data);
  }
  static create(dto: CreateStandardDto, userId: number): ConfigurationStandard {
    const entities = new ConfigurationStandard();
    entities.name = dto.name.toUpperCase();
    entities.type = dto.type.toUpperCase();
    entities.create_user_id = userId;
    entities.createAt = new Date();
    return entities;
  }
  update(dto: UpdateStandardDto, userId: number) {
    this.name = dto.name.toUpperCase();
    this.type = dto.type.toUpperCase();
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
      type: this.type,
      createAt: formatDate(this.createAt.toString()),
    };
  }
}
