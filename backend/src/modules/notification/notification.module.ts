import { Module, Global } from '@nestjs/common';
import { MailModule } from 'src/infra/adapters/mail/mail.module';
import { SpaceMemberModule } from '../spaceMember/spaceMember.module';
import { NotificationService } from './notification.service';

@Global()
@Module({
    imports: [MailModule, SpaceMemberModule],
    providers: [NotificationService],
    exports: [NotificationService],
})
export class NotificationModule { }