import React from 'react';
import './DayDetailsPanel.css';

const DayDetailsPanel = ({ date, entries, categories, onClose, onEditEntry }) => {
  const formatDate = (dateStr) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', options);
  };

  const getCategoryConfig = (categoryId) => {
    return categories.find(c => c.id === categoryId);
  };

  const getCategoryName = (categoryId) => {
    return categories.find(c => c.id === categoryId)?.name || categoryId;
  };

  const getFieldLabel = (categoryId, fieldName) => {
    const category = getCategoryConfig(categoryId);
    if (!category) return fieldName;
    const field = category.fields?.find(f => f.name === fieldName);
    return field?.label || fieldName;
  };

  const sortedEntries = [...entries].sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="day-details-overlay" onClick={onClose}>
      <div className="day-details-panel" onClick={(e) => e.stopPropagation()}>
        <div className="day-details-header">
          <div>
            <h2>{formatDate(date)}</h2>
            <p className="entry-count">{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</p>
          </div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="day-details-content">
          {entries.length === 0 ? (
            <div className="no-entries">
              <p>No entries for this date</p>
            </div>
          ) : (
            <div className="entries-grid">
              {sortedEntries.map(entry => (
                <div
                  key={entry.id}
                  className="entry-card"
                  style={{ borderLeft: `5px solid ${entry.color}` }}
                >
                  <div className="entry-card-header">
                    <div className="entry-card-title">{entry.title}</div>
                    <div
                      className="entry-color-dot"
                      style={{ backgroundColor: entry.color }}
                      title={getCategoryName(entry.category)}
                    ></div>
                  </div>

                  <div className="entry-card-category">
                    {getCategoryName(entry.category)}
                  </div>

                  {entry.description && (
                    <div className="entry-card-description">
                      {entry.description}
                    </div>
                  )}

                  {entry.details && Object.keys(entry.details).length > 0 && (
                    <div className="entry-card-details">
                      {Object.entries(entry.details).map(([key, value]) => (
                        <div key={key} className="detail-item">
                          <span className="detail-key">{getFieldLabel(entry.category, key)}:</span>
                          <span className="detail-value">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    className="entry-card-edit-btn"
                    onClick={() => onEditEntry(entry)}
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DayDetailsPanel;
