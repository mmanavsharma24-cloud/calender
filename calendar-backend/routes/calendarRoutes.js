const express = require('express');
const router = express.Router();
const calendarController = require('../controllers/calendarController');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

router.get('/entries', calendarController.getEntries);
router.get('/entries/:id', calendarController.getEntry);
router.post('/entries', calendarController.createEntry);
router.put('/entries/:id', calendarController.updateEntry);
router.delete('/entries/:id', calendarController.deleteEntry);
router.get('/categories', calendarController.getCategories);

module.exports = router;
