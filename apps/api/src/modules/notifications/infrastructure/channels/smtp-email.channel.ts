import { Injectable } from '@nestjs/common';
import nodemailer from 'nodemailer';

import type { EmailChannel, SendEmailInput } from '@/modules/notifications/domain/channels/email-channel';

@Injectable()
export class SmtpEmailChannel implements EmailChannel {
  async send(input: SendEmailInput) {
    const host = process.env.SMTP_HOST === 'localhost' ? '127.0.0.1' : process.env.SMTP_HOST ?? '127.0.0.1';

    const transporter = nodemailer.createTransport({
      auth: process.env.SMTP_USERNAME
        ? {
            pass: process.env.SMTP_PASSWORD,
            user: process.env.SMTP_USERNAME
          }
        : undefined,
      host,
      port: Number(process.env.SMTP_PORT ?? 1025),
      secure: false
    });

    const result = await transporter.sendMail({
      from: process.env.SMTP_FROM ?? 'no-reply@example.com',
      html: input.html,
      subject: input.subject,
      text: input.text,
      to: input.recipient
    });

    return {
      payload: {
        messageId: result.messageId
      },
      provider: 'smtp',
      status: 'sent'
    };
  }
}
