/* eslint-disable prettier/prettier */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as dotenv from 'dotenv';
import { ValidationExceptionFilter } from './common/filter/index.filter';
// import { DecryptBodyInterceptor } from 'src/infrastructure/common/interceptors/decrypt.interceptor';
dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new ValidationExceptionFilter());
  // app.useGlobalInterceptors(new DecryptBodyInterceptor());
  await app.listen(process.env.APP_PORT);
  console.log(`App running on ${process.env.APP_IP}:${process.env.APP_PORT}`);
}
bootstrap();
