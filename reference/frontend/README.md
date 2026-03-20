# Calendar Frontend

React components for the reusable calendar module.

## Components

### CalendarView (Main Component)

The main calendar component that orchestrates all sub-components.

```jsx
import CalendarView from './Calender/frontend/components/CalendarView';

<CalendarView 
  apiBaseUrl="http://localhost:5000"
  config={{
    colorMap: {
      A: '#FF6B6B',
      B: '#4ECDC4',
      C: '#95E1D3'
    }
  }}
/>
```

**Props:**
- `apiBaseUrl` (string, required): Base URL for API calls
- `config` (object, optional): Configuration object
  - `colorMap`: Custom color mapping for types

### CategoryFilter

Displays filter buttons for categories.

```jsx
<CategoryFilter
  categories={categories}
  selectedCategory={selectedCategory}
  onCategoryChange={setSelectedCategory}
/>
```

### CalendarGrid

Renders the calendar grid with entries.

```jsx
<CalendarGrid
  currentMonth={currentMonth}
  entries={entries}
  onEntryClick={handleEntryClick}
  loading={loading}
/>
```

### DetailPanel

Shows entry details and allows editing.

```jsx
<DetailPanel
  entry={selectedEntry}
  category={selectedEntry?.category}
  onSave={handleSaveEntry}
  onDelete={handleDeleteEntry}
  onClose={() => setShowDetailPanel(false)}
/>
```

### ColorLegend

Displays color legend for entry types.

```jsx
<ColorLegend config={config} />
```

## Hooks

### useCalendarData

Custom hook for managing calendar data and API calls.

```javascript
const {
  entries,
  categories,
  loading,
  error,
  fetchEntries,
  createEntry,
  updateEntry,
  deleteEntry
} = useCalendarData(apiBaseUrl, userId);
```

**Methods:**
- `fetchEntries(startDate, endDate, category?)`: Fetch entries for date range
- `createEntry(entryData)`: Create new entry
- `updateEntry(entryId, updateData)`: Update existing entry
- `deleteEntry(entryId)`: Delete entry

## Styling

The calendar uses CSS Grid and Flexbox for responsive layout. All styles are in `styles/calendar.css`.

### Customization

Override CSS variables or classes:

```css
.calendar-container {
  --primary-color: #333;
  --border-color: #e0e0e0;
  --background-color: #f9f9f9;
}
```

## Integration Example

```jsx
import React from 'react';
import CalendarView from './Calender/frontend/components/CalendarView';

function App() {
  return (
    <div className="app">
      <CalendarView 
        apiBaseUrl="http://localhost:5000"
        config={{
          colorMap: {
            A: '#FF6B6B',
            B: '#4ECDC4',
            C: '#95E1D3'
          }
        }}
      />
    </div>
  );
}

export default App;
```

## Features

- **Month Navigation**: Navigate between months
- **Category Filtering**: Filter entries by category
- **Color Coding**: Visual identification with A/B/C types
- **Dynamic Forms**: Category-specific detail fields
- **Responsive Design**: Works on desktop and mobile
- **Soft Delete**: Entries are soft-deleted, not permanently removed

## Category-Specific Fields

### Training
- Training Location
- Company

### JobSite
- Consumer
- Job Site Name

### Leave
- Leave Type (Sick, Vacation, Personal, Other)
- Reason

## Authentication

The calendar requires authentication. Make sure to:
1. Set the auth token in localStorage as `token`
2. The token will be sent in the `Authorization` header

```javascript
localStorage.setItem('token', 'your-jwt-token');
```

## Responsive Breakpoints

- Desktop: Full grid layout with side panel
- Tablet (≤1024px): Stacked layout
- Mobile (≤768px): Optimized for small screens
