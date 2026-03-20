const CalendarEntry = require('../../models/CalendarEntry');

// Get calendar entries for a date range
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
    res.status(500).json({ error: error.message });
  }
};

// Get single entry
exports.getEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await CalendarEntry.getById(id);

    if (!entry) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    // Verify ownership
    if (entry.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    res.json(entry);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create entry
exports.createEntry = async (req, res) => {
  try {
    const { date, category, type, title, description, color, details } = req.body;
    const userId = req.user.id;

    if (!date || !category || !type || !title) {
      return res.status(400).json({ 
        error: 'date, category, type, and title are required' 
      });
    }

    const entry = await CalendarEntry.create(userId, {
      date,
      category,
      type,
      title,
      description,
      color,
      details: details || {}
    });

    res.status(201).json(entry);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update entry
exports.updateEntry = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Verify ownership
    const entry = await CalendarEntry.getById(id);
    if (!entry || entry.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = await CalendarEntry.update(id, updateData);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete entry
exports.deleteEntry = async (req, res) => {
  try {
    const { id } = req.params;

    // Verify ownership
    const entry = await CalendarEntry.getById(id);
    if (!entry || entry.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await CalendarEntry.delete(id);
    res.json({ message: 'Entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await CalendarEntry.getCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
