import React, { useState, useEffect } from 'react';
import './AdvancedDetailPanel.css';

const AdvancedDetailPanel = ({ entry, categories, onSave, onDelete, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    category: '',
    type: 'A',
    color: '#FF6B6B',
    details: {}
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (entry) {
      setFormData({
        title: entry.title || '',
        description: entry.description || '',
        date: entry.date || '',
        category: entry.category || '',
        type: entry.type || 'A',
        color: entry.color || '#FF6B6B',
        details: entry.details || {}
      });
    } else {
      setFormData({
        title: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
        category: '',
        type: 'A',
        color: '#FF6B6B',
        details: {}
      });
    }
    setErrors({});
  }, [entry]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleCategoryChange = (e) => {
    const categoryId = e.target.value;
    const selectedCat = categories.find(c => c.id === categoryId);
    
    setFormData(prev => ({
      ...prev,
      category: categoryId,
      color: selectedCat?.color || '#FF6B6B'
    }));
    
    if (errors.category) {
      setErrors(prev => ({
        ...prev,
        category: null
      }));
    }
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

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    // Validate category-specific required fields
    if (formData.category && categories) {
      const category = categories.find(c => c.id === formData.category);
      if (category && category.fields) {
        category.fields.forEach(field => {
          if (field.required) {
            const value = formData.details[field.name];
            if (!value || value.toString().trim() === '') {
              newErrors[`detail_${field.name}`] = `${field.label} is required`;
            }
          }
        });
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const submitData = {
      title: formData.title,
      description: formData.description,
      date: formData.date,
      category: formData.category,
      type: formData.type,
      color: formData.color,
      details: formData.details
    };

    onSave(submitData);
  };

  const getFieldsForCategory = () => {
    if (!formData.category) return [];
    const category = categories.find(c => c.id === formData.category);
    return category?.fields || [];
  };

  const renderField = (field) => {
    const value = formData.details[field.name] || '';
    const errorKey = `detail_${field.name}`;
    const hasError = errors[errorKey];

    switch (field.type) {
      case 'text':
        return (
          <div key={field.name}>
            <input
              type="text"
              value={value}
              onChange={(e) => handleDetailChange(field.name, e.target.value)}
              placeholder={field.placeholder || ''}
              required={field.required}
              className={hasError ? 'input-error' : ''}
            />
            {hasError && <span className="error-text">{hasError}</span>}
          </div>
        );
      case 'select':
        return (
          <div key={field.name}>
            <select
              value={value}
              onChange={(e) => handleDetailChange(field.name, e.target.value)}
              required={field.required}
              className={hasError ? 'input-error' : ''}
            >
              <option value="">Select {field.label}</option>
              {field.options && field.options.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            {hasError && <span className="error-text">{hasError}</span>}
          </div>
        );
      default:
        return null;
    }
  };

  const typeColors = {
    'A': '#FF6B6B',
    'B': '#4ECDC4',
    'C': '#95E1D3'
  };

  const selectedCategory = categories.find(c => c.id === formData.category);

  return (
    <div className="detail-panel-overlay" onClick={onClose}>
      <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header" style={{ background: formData.color ? `linear-gradient(135deg, ${formData.color} 0%, ${formData.color}dd 100%)` : 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)' }}>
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
              className={errors.title ? 'input-error' : ''}
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className={errors.date ? 'input-error' : ''}
            />
            {errors.date && <span className="error-text">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label>Category *</label>
            <div className="category-buttons">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-btn ${formData.category === cat.id ? 'active' : ''}`}
                  onClick={() => {
                    const selectedCat = categories.find(c => c.id === cat.id);
                    setFormData(prev => ({
                      ...prev,
                      category: cat.id,
                      color: selectedCat?.color || '#FF6B6B'
                    }));
                    if (errors.category) {
                      setErrors(prev => ({
                        ...prev,
                        category: null
                      }));
                    }
                  }}
                  style={{
                    backgroundColor: formData.category === cat.id ? cat.color : 'white',
                    borderColor: cat.color,
                    color: formData.category === cat.id ? 'white' : cat.color
                  }}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            {errors.category && <span className="error-text">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label>Color Preview</label>
            <div className="color-preview" style={{ backgroundColor: formData.color }}></div>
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
    </div>
  );
};

export default AdvancedDetailPanel;
