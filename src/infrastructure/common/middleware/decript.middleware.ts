/* eslint-disable prettier/prettier */
import {
  Injectable,
  NestMiddleware,
  BadRequestException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as CryptoJS from 'crypto-js';
import * as dotenv from 'dotenv';
dotenv.config();

@Injectable()
export class DecryptBodyMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const secret = process.env.SECRET_KEY;

    // 🔐 1. Desencriptar Body
    if (req.body?.encrypted && typeof req.body.encrypted === 'string') {
      try {
        const decryptedText = CryptoJS.AES.decrypt(req.body.encrypted, secret).toString(CryptoJS.enc.Utf8);
        const parsed = JSON.parse(decryptedText);
        if (!parsed || typeof parsed !== 'object') {
          throw new BadRequestException('Cuerpo desencriptado inválido');
        }
        req.body = parsed;
      } catch {
        throw new BadRequestException('Fallo al desencriptar el cuerpo');
      }
    }

    // 🔐 2. Desencriptar Query Params
    for (const key in req.query) {
      if (typeof req.query[key] === 'string') {
        const value = req.query[key] as string;
        try {
          const decrypted = CryptoJS.AES.decrypt(value, secret).toString(CryptoJS.enc.Utf8);
          req.query[key] = /^\d+$/.test(decrypted) ? Number(decrypted) : decrypted;
        } catch {
          // Si no se puede desencriptar, dejar el valor original
          req.query[key] = value;
        }
      }
    }

    // 🔐 3. Desencriptar Params de ruta (opcional)
    for (const key in req.params) {
      if (typeof req.params[key] === 'string') {
        const value = req.params[key];
        try {
          const decrypted = CryptoJS.AES.decrypt(value, secret).toString(CryptoJS.enc.Utf8);
          req.params[key] = /^\d+$/.test(decrypted) ? Number(decrypted) : decrypted;
        } catch {
          req.params[key] = value;
        }
      }
    }

    next();
  }
}