import { Global, Module } from '@nestjs/common';
import { IMailProvider } from './mail.interface';
import { NodemailerProvider } from './nodemailer.provider';
import { ConfigModule } from '@nestjs/config';
import { MailTemplateService } from './templates/mail-template.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: IMailProvider,
      useClass: NodemailerProvider,
    },
    MailTemplateService,
  ],
  exports: [IMailProvider, MailTemplateService],
})
export class MailModule {}
