export interface Reservation {
  id?: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  area: string;
  details: string;
  status: '접수' | '진행중' | '상담완료' | '취소';
  memo: string;
  createdAt?: string;
}

export interface NotificationLog {
  id: string;
  type: 'email' | 'sms';
  status: 'sent' | 'simulated' | 'failed';
  timestamp: string;
  recipient: string;
  body: string;
  error?: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  iconName: string;
  description: string;
  subfields: string[];
  detailedIntro: string;
  strategy: string;
}

export interface SuccessCase {
  id: string;
  area: string;
  title: string;
  resultBadge: string;
  caseContent: string;
  defenseContent: string;
  resultContent: string;
  resultLabel: string;
}

export interface Lawyer {
  id: string;
  name: string;
  position: string;
  avatarUrl: string;
  quote: string;
  philosophy: string;
  specialFields: string[];
  careers: string[];
}
