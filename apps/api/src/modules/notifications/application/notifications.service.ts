import { Inject, Injectable } from '@nestjs/common';
import type { Prisma } from '@prisma/client';

import { PrismaService } from '@/modules/common/infrastructure/prisma/prisma.service';
import { EMAIL_CHANNEL, type EmailChannel } from '@/modules/notifications/domain/channels/email-channel';
import { SMS_CHANNEL, type SmsChannel } from '@/modules/notifications/domain/channels/sms-channel';
import type {
  EmailLogEntry,
  SmsLogEntry
} from '@/modules/notifications/domain/entities/channel-overview.entity';

@Injectable()
export class NotificationsService {
  constructor(
    @Inject(EMAIL_CHANNEL)
    private readonly emailChannel: EmailChannel,
    @Inject(SMS_CHANNEL)
    private readonly smsChannel: SmsChannel,
    @Inject(PrismaService)
    private readonly prisma: PrismaService
  ) {}

  async listEmailLogs(): Promise<EmailLogEntry[]> {
    const entries = await this.prisma.emailLog.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      take: 50
    });

    return entries.map((entry) => ({
      createdAt: entry.createdAt.toISOString(),
      id: entry.id,
      payload: entry.payload,
      recipient: entry.recipient,
      status: entry.status,
      subject: entry.subject
    }));
  }

  async listSmsLogs(): Promise<SmsLogEntry[]> {
    const entries = await this.prisma.smsLog.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      take: 50
    });

    return entries.map((entry) => ({
      createdAt: entry.createdAt.toISOString(),
      id: entry.id,
      message: entry.message,
      payload: entry.payload,
      recipient: entry.recipient,
      status: entry.status
    }));
  }

  async sendEmail(input: { html: string; payload?: unknown; recipient: string; subject: string; text: string }) {
    try {
      const result = await this.emailChannel.send(input);
      const payload = (input.payload ?? result.payload) as Prisma.InputJsonValue | undefined;

      await this.prisma.emailLog.create({
        data: {
          ...(payload !== undefined ? { payload } : {}),
          recipient: input.recipient,
          status: result.status,
          subject: input.subject
        }
      });
    } catch (error) {
      await this.prisma.emailLog.create({
        data: {
          payload: {
            error: error instanceof Error ? error.message : 'Unknown email error',
            ...('payload' in input && input.payload ? { input: input.payload } : {})
          },
          recipient: input.recipient,
          status: 'failed',
          subject: input.subject
        }
      });
    }
  }

  async sendOrderCreatedNotifications(input: {
    customerPhoneNumber: string;
    customerName: string;
    orderNumber: string;
    totalAmount: number;
  }) {
    await this.sendSms({
      message: `Your order ${input.orderNumber} has been placed successfully. Total: ${input.totalAmount.toFixed(2)} JOD`,
      payload: {
        orderNumber: input.orderNumber,
        type: 'order-created'
      },
      recipient: input.customerPhoneNumber
    });

    const adminEmail = process.env.ADMIN_SEED_EMAIL;
    if (adminEmail) {
      await this.sendEmail({
        html: `<p>Order <strong>${input.orderNumber}</strong> was placed by ${input.customerName}.</p><p>Total: ${input.totalAmount.toFixed(2)} JOD</p>`,
        payload: {
          customerName: input.customerName,
          orderNumber: input.orderNumber,
          totalAmount: input.totalAmount,
          type: 'order-created'
        },
        recipient: adminEmail,
        subject: `New order ${input.orderNumber}`,
        text: `Order ${input.orderNumber} was placed by ${input.customerName}. Total: ${input.totalAmount.toFixed(2)} JOD`
      });
    }
  }

  async sendOtpMessage(input: { code: string; expiresInSeconds: number; recipient: string }) {
    await this.sendSms({
      message: `Noor Commerce login code: ${input.code}`,
      payload: {
        expiresInSeconds: input.expiresInSeconds,
        purpose: 'login-otp'
      },
      recipient: input.recipient
    });
  }

  async sendRegistrationWelcome(input: { fullName: string; recipient: string }) {
    await this.sendSms({
      message: `Welcome ${input.fullName}. Your Noor Commerce account is ready.`,
      payload: {
        purpose: 'customer-register'
      },
      recipient: input.recipient
    });
  }

  async sendSms(input: { message: string; payload?: unknown; recipient: string }) {
    try {
      const result = await this.smsChannel.send(input);
      const payload = (input.payload ?? result.payload) as Prisma.InputJsonValue | undefined;

      await this.prisma.smsLog.create({
        data: {
          message: input.message,
          ...(payload !== undefined ? { payload } : {}),
          provider: result.provider,
          recipient: input.recipient,
          status: result.status
        }
      });
    } catch (error) {
      await this.prisma.smsLog.create({
        data: {
          message: input.message,
          payload: {
            error: error instanceof Error ? error.message : 'Unknown sms error',
            ...('payload' in input && input.payload ? { input: input.payload } : {})
          },
          provider: 'mock',
          recipient: input.recipient,
          status: 'failed'
        }
      });
    }
  }
}
