
export interface PatientProfile {
  id: string;
  name: string;
  clinic: string;
  treatmentStartDate: string;
  totalAligners: number;
  currentAligner: number;
  daysIntoCurrentAligner: number;
  dailyWearHours: number;
  midlineDiscrepancy?: string;
  overjet?: string;
  overbite?: string;
}

export interface ProgressPhoto {
  id: string;
  date: string;
  alignerNumber: number;
  imageUrl: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  PROGRESS = 'progress',
  PLAN = 'plan',
  SUPPORT = 'support'
}
