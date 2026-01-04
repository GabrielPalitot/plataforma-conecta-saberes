import { Injectable, OnModuleInit } from '@nestjs/common';
import {
  FileResponse,
  IStorageProvider,
  UploadFileParams,
} from './storage.interface';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { randomUUID } from 'node:crypto';

@Injectable()
export class LocalStorageProvider implements IStorageProvider, OnModuleInit {
  private readonly uploadFolder = path.resolve(process.cwd(), 'uploads');

  async onModuleInit() {
    try {
      await fs.access(this.uploadFolder);
    } catch {
      await fs.mkdir(this.uploadFolder, { recursive: true });
    }
  }

  async save({ file }: UploadFileParams): Promise<FileResponse> {
    const fileExtension = path.extname(file.originalname);
    const fileName = `${randomUUID()}${fileExtension}`;

    const filePath = path.resolve(this.uploadFolder, fileName);

    await fs.writeFile(filePath, file.buffer);

    return {
      url: `files/${fileName}`,
      key: fileName,
    };
  }

  async delete(key: string): Promise<void> {
    const filePath = path.resolve(this.uploadFolder, key);

    try {
      await fs.access(filePath);
      await fs.unlink(filePath);
    } catch (error) {
      console.warn(`Erro ao deletar arquivo ${key}:`, error);
    }
  }

  getUrl(key: string): string {
    return `files/${key}`;
  }
}
