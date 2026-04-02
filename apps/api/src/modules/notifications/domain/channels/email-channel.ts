export const EMAIL_CHANNEL = Symbol('EMAIL_CHANNEL');

export type SendEmailInput = {
  html: string;
  recipient: string;
  subject: string;
  text: string;
};

export interface EmailChannel {
  send(input: SendEmailInput): Promise<{ payload?: unknown; provider: string; status: string }>;
}
