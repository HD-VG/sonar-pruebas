/* eslint-disable prettier/prettier */
import { ConfigurationTypeDagme } from "src/domain/ag_configuration_type_dagme/entities/configuration_type_dagme.entity";
import { ConfigurationTypeMachine } from "src/domain/ag_configuration_type_machine/entities/configuration_type_machine.entity";
import { ConfigurationUtil } from "src/domain/ag_configuration_utils/entities/configuration_util.entity";
import { ConfigurationTypeWork } from "src/domain/ag_configuration_type_work/entities/configuration_type_work.entity";
import { Reported } from "src/domain/ag_reported/entities/reported.entity";
import { Reporter } from "src/domain/ag_reporter/entities/reporter.entity";
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  ManyToMany,
  JoinTable,
  JoinColumn,
  OneToMany
} from "typeorm";
import { ConfigurationTypeMaterial } from "src/domain/ag_configuration_type_material/entities/configuration_type_material.entity";
import { ConfigurationCars } from 'src/domain/ag_configuration_cars/entities/configuration_car.entity'
import { AsignationUserRol } from "src/domain/auth_asignation_user_rol/entities/asignacion_user_rol.entity";
import { RegisterPicture } from "src/domain/ag_register_picture/entities/register_picture.entity";
import { SnapshotDTO } from "src/presentation/dtos/ag_register/snapshot.dto";
import { CreateRegisterDto } from "src/presentation/dtos/ag_register/create-register.dto";
import { UpdateRegisterDto } from "src/presentation/dtos/ag_register/update-register.dto";
import { formatDate } from "src/common/utils/date.utils";

@Entity('ag_register')
export class Register {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  reason: string;

  @Column()
  address_dagme: string;

  @Column({ nullable: true })
  date_dagme: Date;

  @Column({ nullable: true })
  time_start: string;

  @Column({ nullable: true })
  time_water: string;

  @Column({ nullable: true })
  perforation: string;

  @Column({ nullable: true })
  code: string;

  @Column({ nullable: true })
  cite: number;

  @Column()
  time_init: string;

  @Column()
  time_end: string;

  @Column()
  drill_hole: number;

  @Column({ default: false, nullable: true })
  state: boolean;

  @Column({ type: 'json', nullable: true })
  snapshot: SnapshotDTO;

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

  @ManyToOne(() => Reporter, (reporter) => reporter.register)
  @JoinColumn({ name: 'reporter_id' })
  reporter: Reporter;

  @ManyToOne(() => Reported, (reported) => reported.register)
  @JoinColumn({ name: 'reported_id' })
  reported: Reported;

  @OneToMany(() => ConfigurationTypeMaterial, configurationTypeMaterial => configurationTypeMaterial.register)
  configurationTypeMaterials: ConfigurationTypeMaterial[];

  @OneToMany(() => ConfigurationCars, configurationCar => configurationCar.register)
  configurationCar: ConfigurationCars[];

  @ManyToMany(() => ConfigurationUtil)
  @JoinTable({
    name: "ag_register_configuration_util",
    joinColumn: { name: "register_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "configuration_util_id", referencedColumnName: "id" }
  })
  configurationUtil: ConfigurationUtil[];

  @ManyToMany(() => ConfigurationTypeMachine)
  @JoinTable({
    name: "ag_register_configuration_type_machine",
    joinColumn: { name: "register_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "configuration_type_machine_id", referencedColumnName: "id" }
  })
  configurationTypeMachines: ConfigurationTypeMachine[];

  @ManyToMany(() => ConfigurationTypeDagme)
  @JoinTable({
    name: "ag_register_configuration_type_dagme",
    joinColumn: { name: "register_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "configuration_type_dagme_id", referencedColumnName: "id" }
  })
  configurationTypeDagmes: ConfigurationTypeDagme[];

  @ManyToMany(() => ConfigurationTypeWork)
  @JoinTable({
    name: "ag_register_configuration_type_work",
    joinColumn: { name: "register_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "configuration_type_work_id", referencedColumnName: "id" }
  })
  configurationTypeWorks: ConfigurationTypeWork[];

  @ManyToMany(() => AsignationUserRol)
  @JoinTable({
    name: "ag_register_assignment_worker",
    joinColumn: { name: "register_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "asignacion_user_rol_id", referencedColumnName: "id" }
  })
  assignment_user: AsignationUserRol[];

// reacion register 1-N register_picture
  @OneToMany(() => RegisterPicture, registerPicture => registerPicture.register, { cascade: true })
  registerPictures: RegisterPicture[];


  constructor(data?: Partial<Register>) {
    if (data) Object.assign(this, data);
  }
  static create(dto: CreateRegisterDto,validations, userId: number): Register {
    const entities = new Register();
    entities.reason = dto.reason;
    entities.address_dagme = dto.address_dagme;
    entities.date_dagme = dto.date_dagme;
    entities.time_start = dto.time_start;
    entities.time_water = dto.time_water;
    entities.perforation = dto.perforation;
    entities.code = dto.code;
    entities.cite = dto.cite;
    entities.time_init = dto.time_init;
    entities.time_end = dto.time_end;
    entities.drill_hole = dto.drill_hole;
    entities.configurationTypeMachines =validations.validatedDtoMachine;
    entities.configurationTypeDagmes =validations.validatedDtoDagmes;
    entities.configurationTypeWorks =validations.validatedDtoWorks;
    entities.configurationUtil =validations.validatedDtoUtils;
    entities.state =false;
    entities.reported =validations.reported;
    entities.reporter =validations.reporter;
    entities.assignment_user =validations.validatedDtoWorker;
    entities.create_user_id = userId;
    entities.createAt = new Date();
    return entities;
  }

  update(dto: UpdateRegisterDto,validations,userId: number) {
    this.reason = dto.reason;
    this.address_dagme = dto.address_dagme;
    this.date_dagme = dto.date_dagme;
    this.time_start = dto.time_start;
    this.time_water = dto.time_water;
    this.perforation = dto.perforation;
    this.code = dto.code;
    this.cite = dto.cite;
    this.time_init = dto.time_init;
    this.time_end = dto.time_end;
    this.drill_hole = dto.drill_hole;
    this.configurationTypeMachines = validations.validatedDtoMachine;
    this.configurationTypeDagmes = validations.validatedDtoDagmes;
    this.configurationTypeWorks = validations.validatedDtoWorks;
    this.configurationUtil = validations.validatedDtoUtils;
    this.state = false;
    this.reported = validations.reported;
    this.reporter = validations.reporter;
    this.assignment_user = validations.validatedDtoWorker;
    this.update_user_id = userId;
    this.updateAt = new Date();
  }

  delete(user: number) {
    this.delete_user_id = user;
    this.deleteAt = new Date();
    return this;
  }

  list() {
    return {
      reason: this.reason,
      address_dagme: this.address_dagme,
      time_start: this.time_start,
      time_water: this.time_water,
      perforation: this.perforation,
      code: this.code,
      cite: this.cite,
      time_init: this.time_init,
      time_end: this.time_end,
      drill_hole: this.drill_hole,
      createAt: formatDate(this.createAt.toString()),
    }
  }

}
