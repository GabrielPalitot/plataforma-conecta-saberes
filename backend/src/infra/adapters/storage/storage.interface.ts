export interface UploadFileParams {
  file: Express.Multer.File;
  folder?: string;
}

export interface FileResponse {
  url: string;
  key: string;
}

export abstract class IStorageProvider {
  abstract save(params: UploadFileParams): Promise<FileResponse>;
  abstract delete(key: string): Promise<void>;
  abstract getUrl(key: string): string;
}
