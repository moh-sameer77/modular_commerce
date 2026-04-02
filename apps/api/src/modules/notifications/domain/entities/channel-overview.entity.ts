export type ChannelOverview = {
  email: {
    mode: 'smtp';
    queued: boolean;
    recentCount: number;
  };
  sms: {
    mode: 'provider-adapter';
    queued: boolean;
    recentCount: number;
  };
};

export type EmailLogEntry = {
  createdAt: string;
  id: string;
  payload: unknown;
  recipient: string;
  status: string;
  subject: string;
};

export type SmsLogEntry = {
  createdAt: string;
  id: string;
  message: string;
  payload: unknown;
  recipient: string;
  status: string;
};
