import { Injectable } from '@nestjs/common';

export interface EmailContent {
  html: string;
  text: string;
}

@Injectable()
export class MailTemplateService {
  private readonly styles = `
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; background-color: #f4f4f4; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    .header { background-color: #1976d2; padding: 20px; text-align: center; color: #ffffff; }
    .content { padding: 30px 20px; }
    .button { display: inline-block; background-color: #1976d2; color: #ffffff !important; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold; margin-top: 20px; }
    .footer { background-color: #f9f9f9; padding: 20px; text-align: center; font-size: 12px; color: #777; border-top: 1px solid #eee; }
    .quote { background: #f5f5f5; padding: 15px; border-left: 4px solid #1976d2; margin: 20px 0; font-style: italic; }
    .info-list { list-style: none; padding: 0; }
    .info-list li { padding: 5px 0; border-bottom: 1px solid #eee; }
  `;

  private wrapLayout(contentHtml: string, title: string): string {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>${this.styles}</style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin:0; font-size: 24px;">Conecta Saberes</h1>
          </div>
          <div class="content">
            <h2 style="color: #1976d2; margin-top: 0;">${title}</h2>
            ${contentHtml}
          </div>
          <div class="footer">
            <p>Este é um e-mail automático, por favor não responda.</p>
            <p>&copy; ${new Date().getFullYear()} Conecta Saberes - UFC</p>
          </div>
        </div>
      </body>
      </html>
    `.trim();
  }

  getConfirmationEmail(name: string, link: string): EmailContent {
    const html = this.wrapLayout(
      `
      <p>Olá, <strong>${name}</strong>!</p>
      <p>Bem-vindo ao Conecta Saberes. Para começar a usar a plataforma, precisamos confirmar seu endereço de e-mail.</p>
      <p style="text-align: center;">
        <a href="${link}" class="button">Ativar Minha Conta</a>
      </p>
      <p>Ou copie o link abaixo:</p>
      <p><a href="${link}" style="color: #1976d2;">${link}</a></p>
      `,
      'Confirme seu E-mail',
    );

    const text = `Olá ${name}! Bem-vindo ao Conecta Saberes. Clique no link para ativar sua conta: ${link}`;

    return { html, text };
  }

  getForgotPasswordEmail(name: string, link: string): EmailContent {
    const html = this.wrapLayout(
      `
      <p>Olá, <strong>${name}</strong>.</p>
      <p>Recebemos uma solicitação para redefinir a senha da sua conta.</p>
      <p style="text-align: center;">
        <a href="${link}" class="button">Redefinir Senha</a>
      </p>
      <p>Este link expira em 1 hora. Se você não solicitou, ignore este e-mail.</p>
      `,
      'Recuperação de Senha',
    );

    const text = `Olá ${name}. Use o link para redefinir sua senha: ${link}`;

    return { html, text };
  }

  getNewPostEmail(params: {
    spaceName: string;
    authorName: string;
    content: string;
    link: string;
  }): EmailContent {
    const html = this.wrapLayout(
      `
      <p><strong>${params.authorName}</strong> publicou um novo aviso no espaço <strong>${params.spaceName}</strong>:</p>
      <div class="quote">
        "${params.content.substring(0, 300)}${params.content.length > 300 ? '...' : ''}"
      </div>
      <p style="text-align: center;">
        <a href="${params.link}" class="button">Ver no Mural</a>
      </p>
      `,
      'Novo Aviso no Mural',
    );

    const text = `Novo post em ${params.spaceName} por ${params.authorName}: "${params.content}". Acesse: ${params.link}`;

    return { html, text };
  }

  getNewEventEmail(params: {
    spaceName: string;
    title: string;
    initDate: Date;
    endDate: Date;
    location?: string;
    link: string;
  }): EmailContent {
    const initDateStr = new Date(params.initDate).toLocaleString('pt-BR', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'America/Sao_Paulo',
    });

    const endDateStr = new Date(params.endDate).toLocaleString('pt-BR', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'America/Sao_Paulo',
    });

    const html = this.wrapLayout(
      `
      <p>Um novo evento foi agendado no espaço <strong>${params.spaceName}</strong>.</p>
      <ul class="info-list">
        <li><strong>O quê:</strong> ${params.title}</li>
        <li><strong>Quando:</strong> ${initDateStr} até ${endDateStr}</li>
        ${params.location ? `<li><strong>Onde:</strong> ${params.location}</li>` : ''}
      </ul>
      <p style="text-align: center;">
        <a href="${params.link}" class="button" style="background-color: #2e7d32;">Ver Detalhes</a>
      </p>
      `,
      '📅 Novo Evento Agendado',
    );

    const text = `Novo Evento em ${params.spaceName}: ${params.title} de ${initDateStr} até ${endDateStr}. Acesse: ${params.link}`;

    return { html, text };
  }
}
