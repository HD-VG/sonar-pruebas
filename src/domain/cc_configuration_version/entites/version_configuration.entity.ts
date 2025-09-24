/* eslint-disable prettier/prettier */
import { formatDate } from 'src/common/utils/date.utils';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ChainOfCustody } from 'src/domain/shared/index.entity'
@Entity('cc_configuration_version')
export class ConfigurationVersion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code_configuration: string;

  @Column()
  version_configuration: string;

  @Column()
  message_configuration: string;

  @Column()
  status_configuration: boolean;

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

  @OneToOne(() => ChainOfCustody, (chainOfCustody) => chainOfCustody.configurationVersion)
  chainOfCustody: ChainOfCustody;

  constructor(data?: Partial<ConfigurationVersion>) {
    if (data) Object.assign(this, data);
  }

  static create(
    dto: {
      code_configuration: string;
      version_configuration: string;
      message_configuration: string;
    },
    userId: number,
  ): ConfigurationVersion {
    const entity = new ConfigurationVersion();
    entity.code_configuration = dto.code_configuration.toUpperCase();
    entity.version_configuration = dto.version_configuration.toUpperCase();
    entity.message_configuration = dto.message_configuration.toUpperCase();
    entity.status_configuration = true;
    entity.create_user_id = userId;
    entity.createAt = new Date();
    return entity;
  }

  update(
    dto: Partial<{
      code_configuration: string;
      version_configuration: string;
      message_configuration: string;
    }>,
    userId: number,
  ) {
    if (dto.code_configuration)
      this.code_configuration = dto.code_configuration.toUpperCase();
    if (dto.version_configuration)
      this.version_configuration = dto.version_configuration.toUpperCase();
    if (dto.message_configuration)
      this.message_configuration = dto.message_configuration.toUpperCase();
    this.update_user_id = userId;
    this.updateAt = new Date();
  }

  softDelete(userId: number) {
    if (this.deleteAt) {
      throw new Error('Este registro ya fue eliminado');
    }

    this.deleteAt = new Date();
    this.delete_user_id = userId;
    this.status_configuration = false;
  }

  desactive(userId: number) {
    this.update_user_id = userId;
    this.updateAt = new Date();
    this.status_configuration = false
  }

  active(userId: number) {
    this.update_user_id = userId;
    this.updateAt = new Date();
    this.status_configuration = true
  }

  get isActive(): boolean {
    return this.status_configuration;
  }


  toResponse() {
    return {
      id: this.id,
      code_configuration: this.code_configuration,
      version_configuration: this.version_configuration,
      message_configuration: this.message_configuration,
      status_configuration: this.status_configuration,
      createAt: formatDate(this.createAt.toString()),
    }
  }
}
