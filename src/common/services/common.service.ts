/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as CryptoJS from 'crypto-js';
import * as dotenv from 'dotenv';
dotenv.config();
@Injectable()
export class CommonService {

  async DecriptResponse(param: string): Promise<string> {
    const AES_SECRET_KEY = process.env.SECRET_KEY
    const salt = CryptoJS.AES.decrypt(param, AES_SECRET_KEY);
    const plainResponse = salt.toString(CryptoJS.enc.Utf8);
    return await bcrypt.hash(plainResponse, 10);
  }
}
