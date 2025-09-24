/* eslint-disable prettier/prettier */
import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AnswerQuery } from 'src/common/interface/answer.interface';
import { IAuthRepository } from 'src/domain/auth/repositories/auth.repository';
import { IAuthRepositoryToken } from 'src/application/auth/tokens/auth-repository.token';
import { AuthService } from 'src/infrastructure/auth/services/auth.service'

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    @Inject(IAuthRepositoryToken)
    private readonly authRepository: IAuthRepository,
    private readonly authService: AuthService
  ) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authorizationHeader = request.headers['authorization'];
    const requestedRole = request.query.rol;

    if (!authorizationHeader) {
      return this.sendErrorResponse(
        context,
        'Authorization header missing',
        false,
      );
    }
    const token = authorizationHeader.split(' ')[1];
    if (!token) {
      return this.sendErrorResponse(context, 'Token missing', false);
    }
    const getToken = await this.authService.getIdToken(token);
    const userRoles = await this.authRepository.findUserById(getToken.toString());
    const userAccessList = userRoles.data;
    const method = request.method;
    const hasAccess = this.checkRoleAndPermissions(
      userAccessList,
      requestedRole,
      method,
    );
    if (!hasAccess) {
      return this.sendErrorResponse(
        context,
        'Access denied for the requested role and permissions',
        false,
      );
    }

    return true;
  }

  checkRoleAndPermissions(
    userAccessList: {
      id: number;
      username: string;
      rol: string;
      permissions: string[];
    }[],
    requestedRole: string,
    method: string,
  ): boolean {
    const userAccess = userAccessList.find(
      (user) => user.rol === requestedRole,
    );

    if (!userAccess) {
      return false;
    }
    const requiredPermission = this.getPermissionByMethod(method);
    return userAccess.permissions.includes(requiredPermission);
  }

  getPermissionByMethod(method: string): string {
    switch (method) {
      case 'POST':
        return 'create';
      case 'GET':
        return 'read';
      case 'PATCH':
        return 'update';
      case 'DELETE':
        return 'delete';
      default:
        return 'read';
    }
  }

  sendErrorResponse(
    context: ExecutionContext,
    message: string,
    status: boolean,
  ): boolean {
    const response = context.switchToHttp().getResponse();
    const answer: AnswerQuery = {
      message,
      error: message,
      data: null,
      status,
      statusCode: 403,
    };

    response.status(403).json(answer);
    return false;
  }
}
