/* eslint-disable prettier/prettier */
import { DeleteRegisterPictureUseCase } from './index.use-case';
import { IRegisterPictureRepository } from 'src/domain/ag_register_picture/interface/register_picture.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('DeleteRegisterPictureUseCase', () => {
    let useCase: DeleteRegisterPictureUseCase;
    let repository: IRegisterPictureRepository;

    beforeEach(() => {
        repository = {
        delete: jest.fn(),
        } as any;

        useCase = new DeleteRegisterPictureUseCase(repository);
    });

    it('should call repository.delete with correct parameters', async () => {
        const dto: FindById = {
        id: 1,
        };
        const userId = 1;
        const expectedResult = { status: true, message: 'Registro Imagen eliminado',
        data: [{
                    id: 1,
                    name: 'RegisterPicture',
                    basic_coste: 123
                }],
                all: 1,
        };

        (repository.delete as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto, userId);

        expect(repository.delete).toHaveBeenCalledWith(dto, userId);
        expect(result).toEqual(expectedResult);
    });
});