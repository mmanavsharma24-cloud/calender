# Reusable Calendar Module

A flexible, category-based calendar system with color-coded entries and dynamic detail panels.

## Features

- **Category-based filtering** (Training, Job Site, Leave, etc.)
- **Color-coded entries** (A/B/C or custom types)
- **Dynamic detail panels** - shows different fields per category
- **Responsive grid layout**
- **Easy integration** into any project

## Project Structure

```
Calender/
├── frontend/
│   ├── components/
│   │   ├── CalendarView.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── EntryCard.jsx
│   │   ├── DetailPanel.jsx
│   │   └── ColorLegend.jsx
│   ├── hooks/
│   │   └── useCalendarData.js
│   ├── styles/
│   │   └── calendar.css
│   └── README.md
├── backend/
│   ├── models/
│   │   └── CalendarEntry.js
│   ├── routes/
│   │   └── calendarRoutes.js
│   ├── controllers/
│   │   └── calendarController.js
│   ├── migrations/
│   │   └── create_calendar_table.sql
│   └── README.md
└── README.md
```

## Quick Start

### Backend Setup
1. Run migration: `npm run migrate:calendar`
2. Start server with calendar routes enabled

### Frontend Setup
1. Import components: `import { CalendarView } from './Calender/frontend/components'`
2. Pass config with categories and colors
3. Connect to API endpoints

## Configuration

Define your categories and colors:
```javascript
const calendarConfig = {
  categories: ['Training', 'JobSite', 'Leave'],
  colorMap: {
    A: '#FF6B6B', // Red
    B: '#4ECDC4', // Blue
    C: '#95E1D3'  // Green
  }
}
```

## API Endpoints

- `GET /api/calendar/entries` - Fetch entries
- `POST /api/calendar/entries` - Create entry
- `PUT /api/calendar/entries/:id` - Update entry
- `DELETE /api/calendar/entries/:id` - Delete entry

## Integration Example

```javascript
import CalendarView from './Calender/frontend/components/CalendarView'

<CalendarView 
  config={calendarConfig}
  apiBaseUrl="http://localhost:5000"
/>
```
