const CalendarEntry = require('../models/CalendarEntry');

exports.getEntries = async (req, res) => {
  try {
    const { startDate, endDate, category } = req.query;
    const userId = req.user.id;

    if (!startDate || !endDate) {
      return res.status(400).json({ 
        error: 'startDate and endDate are required' 
      });
    }

    const entries = await CalendarEntry.getByDateRange(
      userId,
      startDate,
      endDate,
      category
    );

    res.json(entries);
  } catch (error) {
    console.error('Error fetching entries:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.getEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await CalendarEntry.getById(id);

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    if (entry.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    res.json(entry);
  } catch (error) {
    console.error('Error fetching entry:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.createEntry = async (req, res) => {
  try {
    const { date, category, type, title, description, color, details } = req.body;
    const userId = req.user.id;

    if (!date || !category || !type || !title) {
      return res.status(400).json({ 
        error: 'date, category, type, and title are required' 
      });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ 
        error: 'Invalid date format. Use YYYY-MM-DD' 
      });
    }

    if (!['A', 'B', 'C'].includes(type)) {
      return res.status(400).json({ 
        error: 'Type must be A, B, or C' 
      });
    }

    const entry = await CalendarEntry.create(userId, {
      date,
      category,
      type,
      title: title.trim(),
      description: description ? description.trim() : null,
      color: color || null,
      details: details || {}
    });

    res.status(201).json(entry);
  } catch (error) {
    console.error('Error creating entry:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.updateEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const entry = await CalendarEntry.getById(id);
    if (!entry || entry.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    if (updateData.date && !/^\d{4}-\d{2}-\d{2}$/.test(updateData.date)) {
      return res.status(400).json({ 
        error: 'Invalid date format. Use YYYY-MM-DD' 
      });
    }

    if (updateData.type && !['A', 'B', 'C'].includes(updateData.type)) {
      return res.status(400).json({ 
        error: 'Type must be A, B, or C' 
      });
    }

    const updated = await CalendarEntry.update(id, updateData);
    res.json(updated);
  } catch (error) {
    console.error('Error updating entry:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.deleteEntry = async (req, res) => {
  try {
    const { id } = req.params;

    const entry = await CalendarEntry.getById(id);
    if (!entry || entry.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await CalendarEntry.delete(id);
    res.json({ message: 'Entry deleted successfully' });
  } catch (error) {
    console.error('Error deleting entry:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = require('../config/calendarConfig').categories;
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: error.message });
  }
};
