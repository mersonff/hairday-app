import { useState, useMemo } from 'react';
import { UserIcon } from './Icons';
import { DatePicker } from './DatePicker';
import { AVAILABLE_TIMES } from '../utils/periods';
import { Appointment } from '../types';

interface SidebarProps {
  onAddAppointment: (clientName: string, date: string, time: string) => void;
  appointments: Appointment[];
}

export function Sidebar({ onAddAppointment, appointments }: SidebarProps) {
  const [clientName, setClientName] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (clientName && selectedDate && selectedTime) {
      onAddAppointment(clientName, selectedDate, selectedTime);
      setClientName('');
      setSelectedTime('');
    }
  };

  // Get booked times for the selected date only
  const bookedTimes = useMemo(() => {
    if (!selectedDate) return [];
    return appointments
      .filter(app => app.date === selectedDate)
      .map(app => app.time);
  }, [appointments, selectedDate]);

  const isTimeDisabled = (time: string) => {
    return bookedTimes.includes(time);
  };

  return (
    <div className="sidebar">
      <div className="title-section">
        <h1 className="title">Agende um atendimento</h1>
        <p className="subtitle">
          Selecione data, horário e informe o nome do cliente para criar o agendamento
        </p>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <DatePicker
          label="Data"
          value={selectedDate}
          onChange={setSelectedDate}
        />

        <div className="form-group">
          <label className="form-label">Horários</label>
          <div className="time-list">
            {Object.entries(AVAILABLE_TIMES).map(([period, times]) => (
              <div key={period} className="time-period">
                <div className="period-label">
                  {period === 'morning' ? 'Manhã' : period === 'afternoon' ? 'Tarde' : 'Noite'}
                </div>
                <div className="time-options">
                  {times.map((time) => (
                    <button
                      key={time}
                      type="button"
                      className={`time-button ${
                        !isTimeDisabled(time) ? 'available' : ''
                      } ${selectedTime === time ? 'selected' : ''}`}
                      onClick={() => setSelectedTime(time)}
                      disabled={isTimeDisabled(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Cliente</label>
          <div className="input-wrapper">
            <div className="input-icon">
              <UserIcon />
            </div>
            <input
              type="text"
              className="input"
              placeholder="Nome do cliente"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="submit-button"
          disabled={!clientName || !selectedDate || !selectedTime}
        >
          AGENDAR
        </button>
      </form>
    </div>
  );
}
