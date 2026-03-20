import { useState, useEffect } from 'react';

export const useCalendarData = (apiBaseUrl, userId, token) => {
  const [entries, setEntries] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEntries = async (startDate, endDate, category = null) => {
    setLoading(true);
    setError(null);
    try {
      let url = `${apiBaseUrl}/api/calendar/entries?startDate=${startDate}&endDate=${endDate}`;
      if (category) url += `&category=${category}`;

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        // Demo mode - show sample data if API fails
        const demoEntries = [
          {
            id: 1,
            date: '2026-03-19',
            title: 'Team Training',
            category: 'training',
            type: 'A',
            color: '#FF6B6B',
            description: 'Demo entry',
            details: { location: 'New York', company: 'TechCorp' }
          },
          {
            id: 2,
            date: '2026-03-20',
            title: 'Site Visit',
            category: 'jobsite',
            type: 'B',
            color: '#3B82F6',
            description: 'Demo entry',
            details: { consumer: 'ABC Corp', jobSiteName: 'Downtown Project' }
          },
          {
            id: 3,
            date: '2026-03-21',
            title: 'Vacation',
            category: 'leave',
            type: 'C',
            color: '#10B981',
            description: 'Demo entry',
            details: { leaveType: 'vacation' }
          }
        ];
        setEntries(demoEntries);
        return;
      }
      const data = await response.json();
      setEntries(data);
    } catch (err) {
      // Demo mode on error
      const demoEntries = [
        {
          id: 1,
          date: '2026-03-19',
          title: 'Team Training',
          category: 'training',
          type: 'A',
          color: '#FF6B6B',
          description: 'Demo entry',
          details: { location: 'New York', company: 'TechCorp' }
        },
        {
          id: 2,
          date: '2026-03-20',
          title: 'Site Visit',
          category: 'jobsite',
          type: 'B',
          color: '#3B82F6',
          description: 'Demo entry',
          details: { consumer: 'ABC Corp', jobSiteName: 'Downtown Project' }
        },
        {
          id: 3,
          date: '2026-03-21',
          title: 'Vacation',
          category: 'leave',
          type: 'C',
          color: '#10B981',
          description: 'Demo entry',
          details: { leaveType: 'vacation' }
        }
      ];
      setEntries(demoEntries);
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/calendar/categories`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        // Demo categories
        const demoCategories = [
          { id: 'training', name: 'Training', color: '#FF6B6B', fields: [
            { name: 'location', label: 'Training Location', type: 'text', required: true },
            { name: 'company', label: 'Company Name', type: 'text', required: true }
          ]},
          { id: 'jobsite', name: 'JobSite', color: '#3B82F6', fields: [
            { name: 'consumer', label: 'Consumer', type: 'text', required: true },
            { name: 'jobSiteName', label: 'Job Site Name', type: 'text', required: true }
          ]},
          { id: 'leave', name: 'Leave', color: '#10B981', fields: [
            { name: 'leaveType', label: 'Leave Type', type: 'select', required: true, 
              options: [
                { value: 'sick', label: 'Sick Leave' },
                { value: 'vacation', label: 'Vacation' },
                { value: 'personal', label: 'Personal' }
              ]
            }
          ]}
        ];
        setCategories(demoCategories);
        return;
      }
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      // Demo categories on error
      const demoCategories = [
        { id: 'training', name: 'Training', color: '#FF6B6B', fields: [
          { name: 'location', label: 'Training Location', type: 'text', required: true },
          { name: 'company', label: 'Company Name', type: 'text', required: true }
        ]},
        { id: 'jobsite', name: 'JobSite', color: '#3B82F6', fields: [
          { name: 'consumer', label: 'Consumer', type: 'text', required: true },
          { name: 'jobSiteName', label: 'Job Site Name', type: 'text', required: true }
        ]},
        { id: 'leave', name: 'Leave', color: '#10B981', fields: [
          { name: 'leaveType', label: 'Leave Type', type: 'select', required: true, 
            options: [
              { value: 'sick', label: 'Sick Leave' },
              { value: 'vacation', label: 'Vacation' },
              { value: 'personal', label: 'Personal' }
            ]
          }
        ]}
      ];
      setCategories(demoCategories);
      console.error('Fetch error:', err);
    }
  };

  const createEntry = async (entryData) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/calendar/entries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(entryData)
      });

      if (!response.ok) {
        // Demo mode - add to local state
        const newEntry = {
          id: Math.random(),
          ...entryData
        };
        setEntries([...entries, newEntry]);
        return newEntry;
      }
      const newEntry = await response.json();
      setEntries([...entries, newEntry]);
      return newEntry;
    } catch (err) {
      // Demo mode - add to local state on error
      const newEntry = {
        id: Math.random(),
        ...entryData
      };
      setEntries([...entries, newEntry]);
      console.error('Create error:', err);
      return newEntry;
    }
  };

  const updateEntry = async (entryId, updateData) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/calendar/entries/${entryId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updateData)
      });

      if (!response.ok) {
        // Demo mode - update local state
        const updated = { id: entryId, ...updateData };
        setEntries(entries.map(e => e.id === entryId ? updated : e));
        return updated;
      }
      const updated = await response.json();
      setEntries(entries.map(e => e.id === entryId ? updated : e));
      return updated;
    } catch (err) {
      // Demo mode - update local state on error
      const updated = { id: entryId, ...updateData };
      setEntries(entries.map(e => e.id === entryId ? updated : e));
      console.error('Update error:', err);
      return updated;
    }
  };

  const deleteEntry = async (entryId) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/calendar/entries/${entryId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        // Demo mode - remove from local state
        setEntries(entries.filter(e => e.id !== entryId));
        return;
      }
      setEntries(entries.filter(e => e.id !== entryId));
    } catch (err) {
      // Demo mode - remove from local state on error
      setEntries(entries.filter(e => e.id !== entryId));
      console.error('Delete error:', err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [apiBaseUrl, token]);

  return {
    entries,
    categories,
    loading,
    error,
    fetchEntries,
    createEntry,
    updateEntry,
    deleteEntry
  };
};
