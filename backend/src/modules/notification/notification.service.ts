import { Inject, Injectable, Logger } from '@nestjs/common';
import { IMailProvider } from 'src/infra/adapters/mail/mail.interface';
import { SpaceMemberService } from '../spaceMember/spaceMember.service';
import { MailTemplateService } from 'src/infra/adapters/mail/templates/mail-template.service';

interface NotifyPostParams {
  spaceId: string;
  spaceName: string;
  postContent: string;
  authorName: string;
}

interface NotifyEventParams {
  spaceId: string;
  spaceName: string;
  eventTitle: string;
  initEventDate: Date;
  endEventDate: Date;
  eventLink?: string;
}

@Injectable()
export class NotificationService {
  private readonly logger = new Logger(NotificationService.name);
  private readonly frontendUrl =
    process.env.FRONTEND_URL || 'http://localhost:3000';

  constructor(
    @Inject(IMailProvider) private readonly mailProvider: IMailProvider,
    private readonly spaceMemberService: SpaceMemberService,
    private readonly mailTemplateService: MailTemplateService,
  ) {}

  async notifyNewPost(params: NotifyPostParams): Promise<void> {
    const emails = await this.spaceMemberService.getAllMemberEmails(
      params.spaceId,
    );

    if (emails.length === 0) return;

    this.logger.log(
      `Sending Post Notification to ${emails.length} members...`,
      NotificationService.name,
    );
    const { html } = this.mailTemplateService.getNewPostEmail({
      spaceName: params.spaceName,
      authorName: params.authorName,
      content: params.postContent,
      link: `${this.frontendUrl}/spaces/details/${params.spaceId}`,
    });
    const emailPromises = emails.map((email) =>
      this.mailProvider.sendMail({
        to: email,
        subject: `[${params.spaceName}] Novo aviso de ${params.authorName}`,
        body: html,
      }),
    );

    Promise.all(emailPromises).catch((err) =>
      this.logger.error('Failed to send post notifications', err),
    );
  }

  async notifyNewEvent(params: NotifyEventParams): Promise<void> {
    const emails = await this.spaceMemberService.getAllMemberEmails(
      params.spaceId,
    );

    if (emails.length === 0) return;

    this.logger.log(
      `Sending Event Notification to ${emails.length} members...`,
      NotificationService.name,
    );

    const { html } = this.mailTemplateService.getNewEventEmail({
      spaceName: params.spaceName,
      title: params.eventTitle,
      initDate: params.initEventDate,
      endDate: params.endEventDate,
      location: params.eventLink,
      link: `${this.frontendUrl}/spaces/details/${params.spaceId}`,
    });

    const emailPromises = emails.map((email) =>
      this.mailProvider.sendMail({
        to: email,
        subject: `[${params.spaceName}] Novo Evento: ${params.eventTitle}`,
        body: html,
      }),
    );

    Promise.all(emailPromises).catch((err) =>
      this.logger.error('Failed to send event notifications', err),
    );
  }
}
