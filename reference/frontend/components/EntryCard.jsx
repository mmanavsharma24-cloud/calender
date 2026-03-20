import React from 'react';

const EntryCard = ({ entry, onClick }) => {
  const typeColors = {
    'A': '#FF6B6B',
    'B': '#4ECDC4',
    'C': '#95E1D3'
  };

  const bgColor = entry.color || typeColors[entry.type] || '#E0E0E0';

  return (
    <div
      className="entry-card"
      onClick={onClick}
      style={{ backgroundColor: bgColor }}
      title={entry.title}
    >
      <span className="entry-type">{entry.type}</span>
      <span className="entry-title">{entry.title}</span>
    </div>
  );
};

export default EntryCard;
