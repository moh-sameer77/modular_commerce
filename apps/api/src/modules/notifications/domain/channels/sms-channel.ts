export const SMS_CHANNEL = Symbol('SMS_CHANNEL');

export type SendSmsInput = {
  message: string;
  recipient: string;
};

export interface SmsChannel {
  send(input: SendSmsInput): Promise<{ payload?: unknown; provider: string; status: string }>;
}
