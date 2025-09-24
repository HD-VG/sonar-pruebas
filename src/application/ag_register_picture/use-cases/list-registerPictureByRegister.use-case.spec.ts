/* eslint-disable prettier/prettier */
import { ListRegisterPictureByRegisterUseCase } from './index.use-case';
import { IRegisterPictureRepository } from 'src/domain/ag_register_picture/interface/register_picture.interface';
import { FindById } from 'src/common/dto/findById.dto';

describe('ListRegisterPictureByRegisterUseCase', () => {
    let useCase: ListRegisterPictureByRegisterUseCase;
    let repository: IRegisterPictureRepository;

    beforeEach(() => {
        repository = {
        listPicturesById: jest.fn(),
        } as any;

        useCase = new ListRegisterPictureByRegisterUseCase(repository);
    });

    it('should call repository.listPicturesById with correct parameters', async () => {
        //este ide es del register para buscar las imagenes relacionadas a este register
        const dto: FindById = {
            id: 1,
            };
        const expectedResult = { status: true, message: 'Registro encontrado',
        data: [{
                    id: 1,
                    name: "RegisterPicture",
                    basic_coste: 123
                }],
                all: 1,
        };

        (repository.listPicturesById as jest.Mock).mockResolvedValue(expectedResult);

        const result = await useCase.execute(dto);

        expect(repository.listPicturesById).toHaveBeenCalledWith(dto);
        expect(result).toEqual(expectedResult);
    });
});