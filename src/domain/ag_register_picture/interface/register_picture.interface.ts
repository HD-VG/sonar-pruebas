/* eslint-disable prettier/prettier */
import { AnswerQuery, FindById } from 'src/common/dto/index.dto';
import { CreateRegisterPictureDto } from 'src/presentation/dtos/ag_register_picture/index.dto';

export interface IRegisterPictureRepository {
    create(createRegisterPictureDto: CreateRegisterPictureDto,registerPicture : Express.Multer.File, user_id: number): Promise<AnswerQuery>
    listPicturesById(findById: FindById)
    delete(dto: FindById,userId: number)
}