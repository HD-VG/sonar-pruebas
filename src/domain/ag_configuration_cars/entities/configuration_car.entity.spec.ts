import { ConfigurationCars } from './configuration_car.entity';
import { Register } from 'src/domain/ag_register/entities/register.entity';
import { CreateConfigurationCarDto, UpdateConfigurationCarDto } from 'src/presentation/dtos/ag_configuration_cars/index_configuration_cars.dto';

describe('ConfigurationCars Entity', () => {
  const userId = 1;

  it('should construct entity with partial data', () => {
    const entity = new ConfigurationCars({ id: 1, license_plate: 'XYZ123' });
    expect(entity.id).toBe(1);
    expect(entity.license_plate).toBe('XYZ123');
  });

  it('should create entity from dto', () => {
    const dto = {
      id_vehiculo: 'veh-01',
      placa: 'abc123',
      marca: 'toyota',
      modelo: 'corolla',
      costo_base: 123.45,
      estado: 1,
    };
    const createDto: CreateConfigurationCarDto = { 
        register_id: 1,
        car:1,
        time: '10:00' };
    const register: Register = { id: 10 } as Register;

    const entity = ConfigurationCars.create(dto, createDto, register, userId);

    expect(entity.id_vehiculo).toBe('veh-01');
    expect(entity.license_plate).toBe('ABC123'); // uppercase
    expect(entity.make).toBe('TOYOTA');
    expect(entity.model).toBe('COROLLA');
    expect(entity.basic_coste).toBe(123.45);
    expect(entity.estado).toBe(1);
    expect(entity.time).toBe('10:00');
    expect(entity.register).toBe(register);
    expect(entity.create_user_id).toBe(userId);
    expect(entity.createAt).toBeInstanceOf(Date);
  });

  it('should update entity from dto and api response', () => {
    const entity = new ConfigurationCars({
      id_vehiculo: 'veh-01',
      license_plate: 'OLD123',
      make: 'HONDA',
      model: 'CIVIC',
      basic_coste: 100,
      estado: 0,
      time: '09:00',
    });

    const dto: UpdateConfigurationCarDto = { register_id: 1,
        car:1,
        time: '12:00' };
    const getCarsByIdApi = {
      id_vehiculo: 'veh-02',
      placa: 'new456',
      marca: 'ford',
      modelo: 'focus',
      costo_base: 200,
      estado: 1,
      toUpperCase() {
        return {
          marca: 'FORD',
          modelo: 'FOCUS',
        };
      },
    };
    const register: Register = { id: 20 } as Register;

    entity.update(dto, getCarsByIdApi, register, userId);

    expect(entity.id_vehiculo).toBe('veh-02');
    expect(entity.license_plate).toBe('NEW456');
    expect(entity.make).toBe('FORD');
    expect(entity.model).toBe('FOCUS');
    expect(entity.basic_coste).toBe(200);
    expect(entity.estado).toBe(1);
    expect(entity.time).toBe('12:00');
    expect(entity.register).toBe(register);
    expect(entity.update_user_id).toBe(userId);
    expect(entity.updateAt).toBeInstanceOf(Date);
  });

  it('should delete entity with userId', () => {
    const entity = new ConfigurationCars({ id: 1 });

    entity.delete(userId);

    expect(entity.delete_user_id).toBe(userId);
    expect(entity.deleteAt).toBeInstanceOf(Date);
  });

  it('should return response with register info', () => {
    const register: Register = {
      reason: 'Test Reason',
      address_dagme: 'Address',
    } as Register;

    const entity = new ConfigurationCars({
      id: 1,
      id_vehiculo: 'veh-01',
      license_plate: 'AAA111',
      make: 'FORD',
      model: 'RANGER',
      basic_coste: 150.5,
      estado: 1,
      time: '10:00',
      register,
      create_user_id: userId,
      createAt: new Date(),
    });

    const response = entity.getResponse();

    expect(response).toHaveProperty('id', 1);
    expect(response).toHaveProperty('license_plate', 'AAA111');
    expect(response).toHaveProperty('make', 'FORD');
    expect(response.register).toMatchObject({
      reason: 'Test Reason',
      address_dagme: 'Address',
    });
    expect(typeof response.createAt).toBe('string'); // formatDate
  });

  it('should return response with null register', () => {
    const entity = new ConfigurationCars({
      id: 2,
      id_vehiculo: 'veh-02',
      license_plate: 'BBB222',
      make: 'NISSAN',
      model: 'SENTRA',
      basic_coste: 99.9,
      estado: 0,
      time: '11:00',
      create_user_id: userId,
      createAt: new Date(),
    });

    const response = entity.getResponse();

    expect(response.register).toBeNull();
  });
});
