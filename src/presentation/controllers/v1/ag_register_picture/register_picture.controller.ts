/* eslint-disable prettier/prettier */
import { Controller, 
  Post, 
  Body, 
  UseGuards, 
  Request, 
  UseInterceptors,
  UploadedFile, 
  Param,
  Delete,
  Get,
  Res 
} from '@nestjs/common';
import { FindById } from 'src/common/dto/index.dto';
import { RegisterPictureService } from 'src/infrastructure/ag_register_picture/service/register_picture.service'
import { CreateRegisterPictureDto} from 'src/presentation/dtos/ag_register_picture/index.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard, JwtStrategy } from 'src/infrastructure/auth/guards/index.guard';
import { CreateRegisterPictureUseCase,
  ListRegisterPictureByRegisterUseCase,
  DeleteRegisterPictureUseCase,
} from 'src/application/ag_register_picture/use-cases/index.use-case'

import { Response } from 'express';

@UseGuards(JwtAuthGuard, JwtStrategy)
@Controller('v1/register-picture')
export class RegisterPictureController {
  constructor(
    private readonly registerPictureService: RegisterPictureService,
    private readonly createRegisterPictureUseCase : CreateRegisterPictureUseCase,
    private readonly listregisterPictureByRegisterUseCase : ListRegisterPictureByRegisterUseCase,
    private readonly deleteRegisterPictureUseCase : DeleteRegisterPictureUseCase,
  ) {}

@Post()
@UseInterceptors(FileInterceptor('file'))
create(
  @UploadedFile() file: Express.Multer.File,
  @Body() createRegisterPictureDto: CreateRegisterPictureDto,
  @Request() req
) {
  //solo recibimos el archivo y el dto las validaciones se encargara el servicio
  return this.createRegisterPictureUseCase.execute(
    createRegisterPictureDto,
    file,
    req.user.userId,
  );
}

//encapsulara todas las imagenes y devolver un zip descargable
  @Get('list_pictures/:id')
  async listFile(@Res() res: Response,
    @Param('id') id: string
    ) {
      const findById: FindById = {
      id: Number(id),
    };
    const zipStream = await this.listregisterPictureByRegisterUseCase.execute(findById);
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="register_files_All.zip"');
    zipStream.pipe(res);
  }

//trabajar en el delete-------------------------

  @Delete(':id')
    remove(@Param('id') id: string, @Request() req) {
      {
        const findById: FindById = {
        id: Number(id),
      };
      return this.deleteRegisterPictureUseCase.execute(
        findById,
        req.user.userId
      );
    }
  } 
}