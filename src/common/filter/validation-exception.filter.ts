/* eslint-disable prettier/prettier */
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  BadRequestException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch(BadRequestException)
export class ValidationExceptionFilter implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const exceptionResponse: any = exception.getResponse();

    // Si los errores son del tipo validación (array de errores)
    const message = exceptionResponse.message || 'Bad Request';

    // Construyendo la respuesta estandarizada según AnswerQuery
    const customResponse = {
      message,
      error: exceptionResponse.error || 'Bad Request',
      data: null,
      status: false,
      statusCode: status,
    };

    // Devolver la respuesta formateada
    response.status(status).json(customResponse);
  }
}
