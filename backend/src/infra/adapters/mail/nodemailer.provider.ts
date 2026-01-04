import { Injectable } from '@nestjs/common';
import { IMailProvider, SendMailDto } from './mail.interface';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NodemailerProvider implements IMailProvider {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get('SMTP_HOST'),
      port: Number(this.configService.get('SMTP_PORT')),
      secure: this.configService.get('SMTP_SECURE') === 'true',
      auth: {
        user: this.configService.get('SMTP_USER'),
        pass: this.configService.get('SMTP_PASS'),
      },
    });
  }

  async sendMail(data: SendMailDto): Promise<void> {
    const plainText = data.body.replace(/<[^>]*>?/gm, '');
    await this.transporter.sendMail({
      from:
        this.configService.get('MAIL_FROM') ||
        '"Conecta Saberes" <onboarding@resend.dev>',
      to: data.to,
      subject: data.subject,
      html: data.body,
      text: plainText,
    });
  }
}
