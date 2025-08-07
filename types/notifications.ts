export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  type: 'system' | 'alert' | 'message';
}

export interface AlertRule {
  id: string;
  name: string;
  enabled: boolean;
  threshold: number;
  channel: 'email' | 'push' | 'both';
  metric: string;
}

export interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  marketingEmails: boolean;
  digestFrequency: 'daily' | 'weekly' | 'monthly';
}