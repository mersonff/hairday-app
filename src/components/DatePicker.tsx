import { useState, useRef, useEffect } from 'react';
import { CalendarIcon, CaretDownIcon } from './Icons';
import './DatePicker.css';

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  label?: string;
  width?: string;
}

export function DatePicker({ value, onChange, label, width = '100%' }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  const handleDateClick = (day: number) => {
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, '0');
    const dayStr = String(day).padStart(2, '0');
    onChange(`${year}-${month}-${dayStr}`);
    setIsOpen(false);
  };

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Previous month days
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({ day: prevMonthDays - i, isCurrentMonth: false });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, isCurrentMonth: true });
    }

    // Next month days
    const remainingDays = 42 - days.length; // 6 weeks * 7 days
    for (let i = 1; i <= remainingDays; i++) {
      days.push({ day: i, isCurrentMonth: false });
    }

    return days;
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentMonth.getMonth() === today.getMonth() &&
      currentMonth.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (day: number) => {
    if (!value) return false;
    const [year, month, dayStr] = value.split('-');
    return (
      parseInt(dayStr) === day &&
      parseInt(month) - 1 === currentMonth.getMonth() &&
      parseInt(year) === currentMonth.getFullYear()
    );
  };

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  return (
    <div className="datepicker-container" ref={pickerRef} style={{ width }}>
      {label && <label className="form-label">{label}</label>}

      <div className="input-wrapper" onClick={() => setIsOpen(!isOpen)}>
        <div className="input-icon">
          <CalendarIcon />
        </div>
        <div className="input datepicker-display">
          {formatDate(value) || 'Selecione a data'}
        </div>
        <div className="dropdown-icon">
          <CaretDownIcon />
        </div>
      </div>

      {isOpen && (
        <div className="datepicker-dropdown">
          <div className="datepicker-header">
            <button
              type="button"
              className="datepicker-nav"
              onClick={previousMonth}
            >
              ‹
            </button>
            <div className="datepicker-month">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </div>
            <button
              type="button"
              className="datepicker-nav"
              onClick={nextMonth}
            >
              ›
            </button>
          </div>

          <div className="datepicker-weekdays">
            {weekDays.map((day) => (
              <div key={day} className="datepicker-weekday">
                {day}
              </div>
            ))}
          </div>

          <div className="datepicker-days">
            {getDaysInMonth().map((dayObj, index) => (
              <button
                key={index}
                type="button"
                className={`datepicker-day ${
                  !dayObj.isCurrentMonth ? 'other-month' : ''
                } ${isToday(dayObj.day) && dayObj.isCurrentMonth ? 'today' : ''} ${
                  isSelected(dayObj.day) && dayObj.isCurrentMonth ? 'selected' : ''
                }`}
                onClick={() => dayObj.isCurrentMonth && handleDateClick(dayObj.day)}
                disabled={!dayObj.isCurrentMonth}
              >
                {dayObj.day}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
