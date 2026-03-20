import React, { useState, useEffect } from 'react';

const DetailPanel = ({ entry, category, onSave, onDelete, onClose }) => {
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

  // Render category-specific fields
  const renderCategoryFields = () => {
    switch (formData.category) {
      case 'Training':
        return (
          <>
            <div className="form-group">
              <label>Training Location</label>
              <input
                type="text"
                value={formData.details.location || ''}
                onChange={(e) => handleDetailChange('location', e.target.value)}
                placeholder="Enter training location"
              />
            </div>
            <div className="form-group">
              <label>Company</label>
              <input
                type="text"
                value={formData.details.company || ''}
                onChange={(e) => handleDetailChange('company', e.target.value)}
                placeholder="Enter company name"
              />
            </div>
          </>
        );
      case 'JobSite':
        return (
          <>
            <div className="form-group">
              <label>Consumer</label>
              <input
                type="text"
                value={formData.details.consumer || ''}
                onChange={(e) => handleDetailChange('consumer', e.target.value)}
                placeholder="Enter consumer name"
              />
            </div>
            <div className="form-group">
              <label>Job Site Name</label>
              <input
                type="text"
                value={formData.details.jobSiteName || ''}
                onChange={(e) => handleDetailChange('jobSiteName', e.target.value)}
                placeholder="Enter job site name"
              />
            </div>
          </>
        );
      case 'Leave':
        return (
          <>
            <div className="form-group">
              <label>Leave Type</label>
              <select
                value={formData.details.leaveType || ''}
                onChange={(e) => handleDetailChange('leaveType', e.target.value)}
              >
                <option value="">Select leave type</option>
                <option value="Sick">Sick Leave</option>
                <option value="Vacation">Vacation</option>
                <option value="Personal">Personal</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Reason</label>
              <textarea
                value={formData.details.reason || ''}
                onChange={(e) => handleDetailChange('reason', e.target.value)}
                placeholder="Enter reason for leave"
              />
            </div>
          </>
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
          <label>Title</label>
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
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option value="Training">Training</option>
            <option value="JobSite">Job Site</option>
            <option value="Leave">Leave</option>
          </select>
        </div>

        <div className="form-group">
          <label>Type (Color)</label>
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
          />
        </div>

        {renderCategoryFields()}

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

export default DetailPanel;
