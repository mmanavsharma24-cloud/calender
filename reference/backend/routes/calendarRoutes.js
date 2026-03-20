const express = require('express');
const router = express.Router();
const calendarController = require('../controllers/calendarController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Get entries for date range
router.get('/entries', calendarController.getEntries);

// Get single entry
router.get('/entries/:id', calendarController.getEntry);

// Create entry
router.post('/entries', calendarController.createEntry);

// Update entry
router.put('/entries/:id', calendarController.updateEntry);

// Delete entry
router.delete('/entries/:id', calendarController.deleteEntry);

// Get categories
router.get('/categories', calendarController.getCategories);

module.exports = router;
