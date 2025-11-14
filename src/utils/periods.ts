import { Period, PeriodConfig, Appointment } from '../types';

export const PERIOD_CONFIG: Record<Period, PeriodConfig> = {
  morning: {
    name: 'Manhã',
    icon: 'sun-horizon',
    timeRange: '09h-12h',
    startHour: 9,
    endHour: 12
  },
  afternoon: {
    name: 'Tarde',
    icon: 'cloud-sun',
    timeRange: '13h-18h',
    startHour: 13,
    endHour: 18
  },
  night: {
    name: 'Noite',
    icon: 'moon-stars',
    timeRange: '19h-21h',
    startHour: 19,
    endHour: 21
  }
};

export const AVAILABLE_TIMES = {
  morning: ['09:00', '10:00', '11:00', '12:00'],
  afternoon: ['13:00', '14:00', '15:00', '16:00', '17:00', '18:00'],
  night: ['19:00', '20:00', '21:00']
};

export function getPeriodFromTime(time: string): Period | null {
  const hour = parseInt(time.split(':')[0]);

  if (hour >= 9 && hour <= 12) return 'morning';
  if (hour >= 13 && hour <= 18) return 'afternoon';
  if (hour >= 19 && hour <= 21) return 'night';

  return null;
}

export function groupAppointmentsByPeriod(appointments: Appointment[]): Record<Period, Appointment[]> {
  const grouped: Record<Period, Appointment[]> = {
    morning: [],
    afternoon: [],
    night: []
  };

  appointments.forEach(appointment => {
    const period = getPeriodFromTime(appointment.time);
    if (period) {
      grouped[period].push(appointment);
    }
  });

  // Sort by time within each period
  Object.keys(grouped).forEach(period => {
    grouped[period as Period].sort((a, b) => a.time.localeCompare(b.time));
  });

  return grouped;
}
