import React, { useState, useEffect } from 'react';
import { useCalendarData } from '../hooks/useCalendarData';
import CategoryFilter from './CategoryFilter';
import CalendarGrid from './CalendarGrid';
import DetailPanel from './DetailPanel';
import ColorLegend from './ColorLegend';
import '../styles/calendar.css';

const CalendarView = ({ apiBaseUrl, config = {} }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [showDetailPanel, setShowDetailPanel] = useState(false);

  const {
    entries,
    categories,
    loading,
    error,
    fetchEntries,
    createEntry,
    updateEntry,
    deleteEntry
  } = useCalendarData(apiBaseUrl);

  // Fetch entries when month changes or category filters
  useEffect(() => {
    const startDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1)
      .toISOString().split('T')[0];
    const endDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0)
      .toISOString().split('T')[0];

    fetchEntries(startDate, endDate, selectedCategory);
  }, [currentMonth, selectedCategory]);

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleEntryClick = (entry) => {
    setSelectedEntry(entry);
    setShowDetailPanel(true);
  };

  const handleSaveEntry = async (entryData) => {
    try {
      if (selectedEntry?.id) {
        await updateEntry(selectedEntry.id, entryData);
      } else {
        await createEntry(entryData);
      }
      setShowDetailPanel(false);
      setSelectedEntry(null);
    } catch (err) {
      console.error('Failed to save entry:', err);
    }
  };

  const handleDeleteEntry = async () => {
    if (selectedEntry?.id && window.confirm('Delete this entry?')) {
      try {
        await deleteEntry(selectedEntry.id);
        setShowDetailPanel(false);
        setSelectedEntry(null);
      } catch (err) {
        console.error('Failed to delete entry:', err);
      }
    }
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <h2>Calendar</h2>
        <div className="month-navigation">
          <button onClick={handlePrevMonth}>&lt;</button>
          <span>{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
          <button onClick={handleNextMonth}>&gt;</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <ColorLegend config={config} />

      <div className="calendar-content">
        <CalendarGrid
          currentMonth={currentMonth}
          entries={entries}
          onEntryClick={handleEntryClick}
          loading={loading}
        />

        {showDetailPanel && (
          <DetailPanel
            entry={selectedEntry}
            category={selectedEntry?.category}
            onSave={handleSaveEntry}
            onDelete={handleDeleteEntry}
            onClose={() => setShowDetailPanel(false)}
          />
        )}
      </div>
    </div>
  );
};

export default CalendarView;
