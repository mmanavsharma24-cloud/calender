import React, { useState, useEffect } from 'react';

const AdvancedDetailPanel = ({ entry, category, categoryConfig, onSave, onDelete, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    category: '',
    type: 'A',
    details: {}
  });

  useEffect(() => {
    if (entry) {
      setFormData({
        title: entry.title || '',
        description: entry.description || '',
        date: entry.date || '',
        category: entry.category || '',
        type: entry.type || 'A',
        details: entry.details || {}
      });
    }
  }, [entry]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDetailChange = (key, value) => {
    setFormData(prev => ({
      ...prev,
      details: {
        ...prev.details,
        [key]: value
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  // Get the fields for the selected category
  const getFieldsForCategory = () => {
    if (!categoryConfig) return [];
    return categoryConfig.fields || [];
  };

  const renderField = (field) => {
    const value = formData.details[field.name] || '';

    switch (field.type) {
      case 'text':
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleDetailChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
          />
        );
      case 'number':
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleDetailChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
          />
        );
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleDetailChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            rows="4"
          />
        );
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleDetailChange(field.name, e.target.value)}
            required={field.required}
          >
            <option value="">Select {field.label}</option>
            {field.options && field.options.map(opt => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      default:
        return null;
    }
  };

  return (
    <div className="detail-panel">
      <div className="panel-header">
        <h3>{entry ? 'Edit Entry' : 'New Entry'}</h3>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      <form onSubmit={handleSubmit} className="detail-form">
        <div className="form-group">
          <label>Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Entry title"
            required
          />
        </div>

        <div className="form-group">
          <label>Date *</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            {/* Categories will be passed as prop */}
          </select>
        </div>

        <div className="form-group">
          <label>Type (Color) *</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="A">A (Red)</option>
            <option value="B">B (Blue)</option>
            <option value="C">C (Green)</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Additional details"
            rows="3"
          />
        </div>

        {/* Render category-specific fields */}
        {getFieldsForCategory().map(field => (
          <div key={field.name} className="form-group">
            <label>
              {field.label}
              {field.required && ' *'}
            </label>
            {renderField(field)}
          </div>
        ))}

        <div className="form-actions">
          <button type="submit" className="btn-save">Save</button>
          {entry && (
            <button type="button" className="btn-delete" onClick={onDelete}>
              Delete
            </button>
          )}
          <button type="button" className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdvancedDetailPanel;
