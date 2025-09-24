/* eslint-disable prettier/prettier */
import { FindById } from './../../../common/dto/findById.dto';

import {
  CheckDto,
  UserAccessResponse
} from 'src/presentation/dtos/auth/index.dto';
import { AnswerQuery } from 'src/common/dto/index.dto'
import { User } from 'src/domain/auth_user/entities/user.entity';

export interface IAuthRepository {
  validateUserCredentials(dto: CheckDto): Promise<User | null>;
  findUserRoles(dto: CheckDto): Promise<UserAccessResponse>;
  findUserById(id: string): Promise<AnswerQuery | null>;
  findUser(findById: FindById) : Promise<User | null>
}
