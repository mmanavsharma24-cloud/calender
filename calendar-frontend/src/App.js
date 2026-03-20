import React, { useState, useEffect } from 'react';
import './App.css';
import Calendar from './components/Calendar';
import AdvancedDetailPanel from './components/AdvancedDetailPanel';
import DayDetailsPanel from './components/DayDetailsPanel';
import { useCalendarData } from './hooks/useCalendarData';

function App() {
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
  const userId = 1;
  const token = 'demo_token';

  const { entries, categories, loading, error, fetchEntries, createEntry, updateEntry, deleteEntry } = useCalendarData(API_URL, userId, token);
  
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [showPanel, setShowPanel] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDayDetails, setShowDayDetails] = useState(false);

  useEffect(() => {
    const startDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).toISOString().split('T')[0];
    const endDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).toISOString().split('T')[0];
    fetchEntries(startDate, endDate, selectedCategory);
  }, [currentMonth, selectedCategory]);

  const handleNewEntry = () => {
    setSelectedEntry(null);
    setShowPanel(true);
  };

  const handleEditEntry = (entry) => {
    setSelectedEntry(entry);
    setShowPanel(true);
  };

  const handleSaveEntry = async (formData) => {
    try {
      if (selectedEntry) {
        await updateEntry(selectedEntry.id, formData);
      } else {
        await createEntry(formData);
      }
      setShowPanel(false);
      setSelectedEntry(null);
    } catch (err) {
      console.error('Error saving entry:', err);
    }
  };

  const handleDeleteEntry = async () => {
    if (selectedEntry && window.confirm('Are you sure you want to delete this entry?')) {
      try {
        await deleteEntry(selectedEntry.id);
        setShowPanel(false);
        setSelectedEntry(null);
      } catch (err) {
        console.error('Error deleting entry:', err);
      }
    }
  };

  const handleClosePanel = () => {
    setShowPanel(false);
    setSelectedEntry(null);
  };

  const handleDayClick = (day) => {
    const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(dateStr);
    setShowDayDetails(true);
  };

  const handleCloseDayDetails = () => {
    setShowDayDetails(false);
    setSelectedDate(null);
  };

  const getEntriesForDate = (dateStr) => {
    return entries.filter(e => e.date === dateStr);
  };

  const getCategoryConfig = (categoryId) => {
    return categories.find(c => c.id === categoryId);
  };

  const selectedCategoryName = selectedCategory 
    ? categories.find(c => c.id === selectedCategory)?.name 
    : 'All Categories';

  return (
    <div className="app">
      <header className="app-header">
        <h1>📅 Calendar</h1>
        
        <div className="header-controls">
          <div className="category-dropdown-wrapper">
            <button 
              className="category-dropdown-btn"
              onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
            >
              <span className="dropdown-label">{selectedCategoryName}</span>
              <span className={`dropdown-icon ${showCategoryDropdown ? 'open' : ''}`}>▼</span>
            </button>
            
            {showCategoryDropdown && (
              <div className="category-dropdown-menu">
                <button 
                  className={`dropdown-item ${!selectedCategory ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(null);
                    setShowCategoryDropdown(false);
                  }}
                >
                  All Categories
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`dropdown-item ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setShowCategoryDropdown(false);
                    }}
                    style={{ borderLeft: `4px solid ${cat.color}` }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="btn-new" onClick={handleNewEntry}>+ New Entry</button>
        </div>
      </header>

      <div className="app-container">
        <div className="calendar-section">
          <Calendar 
            entries={entries}
            currentMonth={currentMonth}
            onMonthChange={setCurrentMonth}
            onEntryClick={handleEditEntry}
            onNewEntry={handleNewEntry}
            onDayClick={handleDayClick}
          />
        </div>
      </div>

      {showPanel && (
        <AdvancedDetailPanel
          entry={selectedEntry}
          categories={categories}
          onSave={handleSaveEntry}
          onDelete={handleDeleteEntry}
          onClose={handleClosePanel}
        />
      )}

      {showDayDetails && selectedDate && (
        <DayDetailsPanel
          date={selectedDate}
          entries={getEntriesForDate(selectedDate)}
          categories={categories}
          onClose={handleCloseDayDetails}
          onEditEntry={handleEditEntry}
        />
      )}
    </div>
  );
}

export default App;
