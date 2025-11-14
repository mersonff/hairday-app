import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { AppointmentsList } from './components/AppointmentsList';
import { Appointment } from './types';
import { ScissorsIcon } from './components/Icons';
import './App.css';

function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const handleAddAppointment = (clientName: string, date: string, time: string) => {
    const newAppointment: Appointment = {
      id: crypto.randomUUID(),
      clientName,
      date,
      time,
    };

    setAppointments((prev) => [...prev, newAppointment]);
    setSelectedDate(date);
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments((prev) => prev.filter((appointment) => appointment.id !== id));
  };

  // Filter appointments by selected date
  const filteredAppointments = appointments.filter(
    (appointment) => appointment.date === selectedDate
  );

  return (
    <div className="app">
      <div className="app-name">
        <div className="logo">
          <div className="logo-icon">
            <ScissorsIcon />
          </div>
          <span className="logo-text">HairDay</span>
        </div>
      </div>
      <Sidebar
        onAddAppointment={handleAddAppointment}
        appointments={appointments}
      />
      <main className="main-content">
        <AppointmentsList
          appointments={filteredAppointments}
          selectedDate={selectedDate}
          onDeleteAppointment={handleDeleteAppointment}
          onDateChange={setSelectedDate}
        />
      </main>
    </div>
  );
}

export default App;
