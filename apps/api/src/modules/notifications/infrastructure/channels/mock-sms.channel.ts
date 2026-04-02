import { Injectable } from '@nestjs/common';

import type { SendSmsInput, SmsChannel } from '@/modules/notifications/domain/channels/sms-channel';

@Injectable()
export class MockSmsChannel implements SmsChannel {
  send(input: SendSmsInput) {
    return Promise.resolve({
      payload: {
        preview: true,
        recipient: input.recipient
      },
      provider: 'mock',
      status: 'sent'
    });
  }
}
