import { Appointment, Period } from '../types';
import { PERIOD_CONFIG, groupAppointmentsByPeriod } from '../utils/periods';
import { SunHorizonIcon, CloudSunIcon, MoonStarsIcon, TrashIcon } from './Icons';
import { DatePicker } from './DatePicker';

interface AppointmentsListProps {
  appointments: Appointment[];
  selectedDate: string;
  onDeleteAppointment: (id: string) => void;
  onDateChange: (date: string) => void;
}

export function AppointmentsList({ appointments, selectedDate, onDeleteAppointment, onDateChange }: AppointmentsListProps) {
  const groupedAppointments = groupAppointmentsByPeriod(appointments);

  const getPeriodIcon = (period: Period) => {
    switch (period) {
      case 'morning':
        return <SunHorizonIcon />;
      case 'afternoon':
        return <CloudSunIcon />;
      case 'night':
        return <MoonStarsIcon />;
    }
  };

  return (
    <div className="content-wrapper">
      <div className="header">
        <div className="header-title title-section">
          <h1 className="title">Sua agenda</h1>
          <p className="subtitle">Consulte os seus cortes de cabelo agendados por dia</p>
        </div>
        <DatePicker
          value={selectedDate}
          onChange={onDateChange}
          width="152px"
        />
      </div>

      <div className="appointments-list">
        {(['morning', 'afternoon', 'night'] as Period[]).map((period) => {
          const periodAppointments = groupedAppointments[period];
          const config = PERIOD_CONFIG[period];

          return (
            <div key={period} className="period-section">
              <div className="period-header">
                <div className="period-icon">{getPeriodIcon(period)}</div>
                <div className="period-name">{config.name}</div>
                <div className="period-time">{config.timeRange}</div>
              </div>

              <div className="clients-list">
                {periodAppointments.length === 0 ? (
                  <div className="empty-state">
                    Você ainda não tem agendamentos cadastrados nesse período.
                  </div>
                ) : (
                  periodAppointments.map((appointment) => (
                    <div key={appointment.id} className="client-item">
                      <div className="client-time">{appointment.time}</div>
                      <div className="client-name">{appointment.clientName}</div>
                      <button
                        className="delete-button"
                        onClick={() => onDeleteAppointment(appointment.id)}
                        title="Excluir agendamento"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
