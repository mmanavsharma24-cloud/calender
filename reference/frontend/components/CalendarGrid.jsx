import React from 'react';
import EntryCard from './EntryCard';

const CalendarGrid = ({ currentMonth, entries, onEntryClick, loading }) => {
  const getDaysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const days = [];

  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const getEntriesForDate = (day) => {
    if (!day) return [];
    const dateStr = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
      .toISOString().split('T')[0];
    return entries.filter(e => e.date === dateStr);
  };

  if (loading) {
    return <div className="calendar-grid loading">Loading...</div>;
  }

  return (
    <div className="calendar-grid">
      <div className="weekdays">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="weekday">{day}</div>
        ))}
      </div>
      <div className="days">
        {days.map((day, idx) => (
          <div key={idx} className={`day ${!day ? 'empty' : ''}`}>
            {day && (
              <>
                <div className="day-number">{day}</div>
                <div className="day-entries">
                  {getEntriesForDate(day).map(entry => (
                    <EntryCard
                      key={entry.id}
                      entry={entry}
                      onClick={() => onEntryClick(entry)}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarGrid;
