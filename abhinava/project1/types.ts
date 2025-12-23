
export enum RiskLevel {
  SAFE = 'SAFE',
  WARNING = 'WARNING',
  DANGER = 'DANGER'
}

export interface User {
  email: string;
  name: string;
}

export interface ScamResult {
  url: string;
  riskScore: number;
  category: string;
  details: string[];
  level: RiskLevel;
  timestamp: number;
}

export interface SmsAlert {
  id: string;
  sender: string;
  message: string;
  url: string;
  riskScore: number;
  category: string;
  timestamp: number;
  isMarkedSafe: boolean;
}

export interface BlockedNumber {
  number: string;
  timestamp: number;
}

export enum ActiveTab {
  PROTECTION = 'PROTECTION',
  CHECKER = 'CHECKER',
  ALERTS = 'ALERTS',
  BLOCKED = 'BLOCKED',
  SETTINGS = 'SETTINGS'
}
