import { useState, useEffect } from 'react';

export const useCalendarData = (apiBaseUrl, userId) => {
  const [entries, setEntries] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch entries for date range
  const fetchEntries = async (startDate, endDate, category = null) => {
    setLoading(true);
    setError(null);
    try {
      let url = `${apiBaseUrl}/api/calendar/entries?startDate=${startDate}&endDate=${endDate}`;
      if (category) url += `&category=${category}`;

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch entries');
      const data = await response.json();
      setEntries(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/calendar/categories`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) throw new Error('Failed to fetch categories');
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      setError(err.message);
    }
  };

  // Create entry
  const createEntry = async (entryData) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/calendar/entries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(entryData)
      });

      if (!response.ok) throw new Error('Failed to create entry');
      const newEntry = await response.json();
      setEntries([...entries, newEntry]);
      return newEntry;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Update entry
  const updateEntry = async (entryId, updateData) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/calendar/entries/${entryId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(updateData)
      });

      if (!response.ok) throw new Error('Failed to update entry');
      const updated = await response.json();
      setEntries(entries.map(e => e.id === entryId ? updated : e));
      return updated;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Delete entry
  const deleteEntry = async (entryId) => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/calendar/entries/${entryId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) throw new Error('Failed to delete entry');
      setEntries(entries.filter(e => e.id !== entryId));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Initialize
  useEffect(() => {
    fetchCategories();
  }, [apiBaseUrl]);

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
