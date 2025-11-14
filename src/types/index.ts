export interface Appointment {
  id: string;
  clientName: string;
  date: string;
  time: string;
}

export type Period = 'morning' | 'afternoon' | 'night';

export interface PeriodConfig {
  name: string;
  icon: string;
  timeRange: string;
  startHour: number;
  endHour: number;
}
