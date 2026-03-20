import React from 'react';

const ColorLegend = ({ config = {} }) => {
  const defaultColors = {
    A: { color: '#FF6B6B', label: 'Type A' },
    B: { color: '#4ECDC4', label: 'Type B' },
    C: { color: '#95E1D3', label: 'Type C' }
  };

  const colors = config.colorMap || defaultColors;

  return (
    <div className="color-legend">
      <span className="legend-title">Legend:</span>
      {Object.entries(colors).map(([key, value]) => (
        <div key={key} className="legend-item">
          <div
            className="legend-color"
            style={{ backgroundColor: typeof value === 'string' ? value : value.color }}
          />
          <span>{typeof value === 'string' ? `Type ${key}` : value.label}</span>
        </div>
      ))}
    </div>
  );
};

export default ColorLegend;
