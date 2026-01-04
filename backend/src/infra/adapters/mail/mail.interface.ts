export interface SendMailDto {
  to: string;
  subject: string;
  body: string;
}

export abstract class IMailProvider {
  abstract sendMail(data: SendMailDto): Promise<void>;
}
