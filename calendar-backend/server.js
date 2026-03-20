const express = require('express');
const cors = require('cors');
require('dotenv').config();

const calendarRoutes = require('./routes/calendarRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/calendar', calendarRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Calendar API running on port ${PORT}`);
});
