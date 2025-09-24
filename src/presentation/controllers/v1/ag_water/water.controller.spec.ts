import { Test, TestingModule } from '@nestjs/testing';
import { WaterController } from './water.controller';
import { WaterService } from 'src/infrastructure/ag_water/services/water.service';
import { JwtStrategy } from 'src/infrastructure/auth/guards/jwt-strategy.guard';
import { JwtService } from '@nestjs/jwt';
import { RolesGuard } from 'src/infrastructure/auth/guards/index.guard';
import { Reflector } from '@nestjs/core';
import { AuthService } from 'src/infrastructure/auth/services/auth.service';
import { IAuthRepositoryToken } from 'src/application/auth/tokens/auth-repository.token';
import {
  CreateWaterUseCase,
  UpdateWaterUseCase,
  ListWaterUseCase,
  FindByWaterUseCase,
  FindAllDataWaterUseCase,
  DeleteWaterUseCase
} from 'src/application/ag_water/use-cases/index.use-case'
import { PaginationDto } from 'src/common/dto/pagination.dto';
describe('WaterController', () => {
  let controller: WaterController;
  let createWaterUseCase: CreateWaterUseCase;
  let listWaterUseCase: ListWaterUseCase;
  let updateWaterUseCase: UpdateWaterUseCase;
  let deleteWaterUseCase: DeleteWaterUseCase;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WaterController],
      providers: [{
        provide: CreateWaterUseCase,
        useValue: { execute: jest.fn() }
      },
      {
        provide: UpdateWaterUseCase,
        useValue: { execute: jest.fn() }
      },
      {
        provide: ListWaterUseCase,
        useValue: { execute: jest.fn() }
      },
      {
        provide: FindByWaterUseCase,
        useValue: { execute: jest.fn() }
      },
      {
        provide: FindAllDataWaterUseCase,
        useValue: { execute: jest.fn() }
      },
      {
        provide: WaterService,
        useValue: { execute: jest.fn() }
      },
      {
        provide: DeleteWaterUseCase,
        useValue: { execute: jest.fn() }
      },
      {
        provide: JwtStrategy,
        useValue: {},
      },
      {
        provide: JwtService,
        useValue: {
          verify: jest.fn(),
          sign: jest.fn(),
        },
      },
      {
        provide: Reflector,
        useValue: { get: jest.fn() }
      },
      {
        provide: IAuthRepositoryToken,
        useValue: { findUserRoles: jest.fn() }
      },
      {
        provide: AuthService,
        useValue: { validateUser: jest.fn() }
      },
      {
        provide: RolesGuard, useClass: RolesGuard
      },],
    }).compile();

    controller = module.get<WaterController>(WaterController);
    createWaterUseCase = module.get<CreateWaterUseCase>(CreateWaterUseCase);
    listWaterUseCase = module.get<ListWaterUseCase>(ListWaterUseCase);
    updateWaterUseCase = module.get<UpdateWaterUseCase>(UpdateWaterUseCase);
    deleteWaterUseCase = module.get<DeleteWaterUseCase>(DeleteWaterUseCase);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call CreateWaterUseCase and return result', async () => {
      const dto = {
        name: 'Agua',
        basic_coste: 15,
        height: 5,
        cohefficient_discharge: 80
      };
      const req = { user: { userId: 1 } };
      const result = { status: true, message: 'Registro creado' };
      jest.spyOn(createWaterUseCase, 'execute').mockResolvedValue(result);
      const response = await controller.create(dto, req);
      expect(createWaterUseCase.execute).toHaveBeenCalledWith(dto, 1);
      expect(response).toEqual(result);
    });
  });

  describe('findAll', () => {
    it('should call ListWaterUseCase and return a paginated result', async () => {
      const paginationDto: PaginationDto = { limit: 10, offset: 0 };
      const result = {
        status: true,
        message: 'Registros encontrados',
        data: [{ id: 1, name: 'Agua Test' }],
        meta: {
          total: 1,
          lastPage: 1,
          currentPage: 1,
          perPage: 10,
          prev: null,
          next: null,
        }
      };
      jest.spyOn(listWaterUseCase, 'execute').mockResolvedValue(result);
      const response = await controller.findAll(paginationDto);
      expect(listWaterUseCase.execute).toHaveBeenCalledWith(paginationDto);
      expect(response).toEqual(result);
    });
  });

  describe('update', () => {
    it('should call UpdateWaterUseCase and return the result', async () => {
      const id = '1';
      const userId = 1;
      const dto = {
        id: 1,
        name: 'Agua Actualizada',
        basic_coste: 15,
        height: 5,
        cohefficient_discharge: 80
      };
      const req = { user: { userId: userId } };
      const result = { status: true, message: 'Registro actualizado' };

      jest.spyOn(updateWaterUseCase, 'execute').mockResolvedValue(result);
      const response = await controller.update(id, dto, req);

      expect(updateWaterUseCase.execute).toHaveBeenCalledWith(+id, dto, userId);
      expect(response).toEqual(result);
    });
  });

  describe('remove', () => {
    it('should call DeleteWaterUseCase and return the result', async () => {
      const id = '1';
      const req = { user: { userId: 1 } };
      const result = { status: true, message: 'Registro eliminado' };
      const deleteId = { id: Number(id) };

      jest.spyOn(deleteWaterUseCase, 'execute').mockResolvedValue(result);
      const response = await controller.remove(id, req);

      expect(deleteWaterUseCase.execute).toHaveBeenCalledWith(deleteId, req.user.userId);
      expect(response).toEqual(result);
    });
  });

});