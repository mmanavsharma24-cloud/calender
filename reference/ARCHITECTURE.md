# Calendar Architecture - Making it Reusable

## Design Philosophy

The calendar is built with **configuration-driven design**, meaning:
- No hardcoded categories or fields
- Everything is defined in config files
- Same codebase works for different projects
- Easy to extend without code changes

## Key Components

### 1. Configuration Layer (`config/calendarConfig.js`)
- Defines categories
- Defines fields for each category
- Defines colors and icons
- Defines API endpoints

### 2. Backend Layer
- **Database**: Flexible key-value storage for details
- **API**: Generic endpoints that work with any category/field
- **Model**: `CalendarEntry` handles any field structure

### 3. Frontend Layer
- **CalendarView**: Main component (reusable)
- **AdvancedDetailPanel**: Dynamic form generator
- **Hooks**: `useCalendarData` for API calls
- **Styles**: Responsive CSS

## Data Flow

```
Config File
    ↓
Frontend Component (reads config)
    ↓
Dynamic Form Generation (based on category)
    ↓
API Call (sends all details)
    ↓
Backend (stores in key-value table)
    ↓
Database (flexible schema)
```

## Why This Architecture?

### ✅ Advantages

1. **Reusable**: Same code for different projects
2. **Flexible**: Add new categories without code changes
3. **Scalable**: Supports unlimited fields per category
4. **Maintainable**: Changes in one place affect all projects
5. **Type-Safe**: Config defines expected fields
6. **Extensible**: Easy to add new field types

### 📊 Comparison

**Before (Hardcoded)**:
```javascript
// Training-specific code
if (category === 'training') {
  // Show training fields
}
// JobSite-specific code
if (category === 'jobsite') {
  // Show jobsite fields
}
```

**After (Config-Driven)**:
```javascript
// Generic code
const fields = categoryConfig.fields;
fields.forEach(field => renderField(field));
```

## File Structure

```
Calender/
├── config/
│   └── calendarConfig.js          # Configuration template
├── backend/
│   ├── models/CalendarEntry.js    # Generic model
│   ├── controllers/calendarController.js
│   ├── routes/calendarRoutes.js
│   └── migrations/create_calendar_table.sql
├── frontend/
│   ├── components/
│   │   ├── CalendarView.jsx       # Main component
│   │   ├── AdvancedDetailPanel.jsx # Dynamic form
│   │   ├── CalendarGrid.jsx
│   │   ├── CategoryFilter.jsx
│   │   └── ...
│   ├── hooks/useCalendarData.js
│   └── styles/calendar.css
├── REUSABLE_GUIDE.md              # How to use in other projects
└── ARCHITECTURE.md                # This file
```

## How to Adapt for Different Projects

### Project A: HR Management
```javascript
// config/calendarConfig.js
categories: [
  { id: 'vacation', name: 'Vacation', fields: [...] },
  { id: 'training', name: 'Training', fields: [...] },
  { id: 'sick-leave', name: 'Sick Leave', fields: [...] }
]
```

### Project B: Project Management
```javascript
// config/calendarConfig.js
categories: [
  { id: 'milestone', name: 'Milestone', fields: [...] },
  { id: 'review', name: 'Review', fields: [...] },
  { id: 'deadline', name: 'Deadline', fields: [...] }
]
```

### Project C: Sales Management
```javascript
// config/calendarConfig.js
categories: [
  { id: 'meeting', name: 'Meeting', fields: [...] },
  { id: 'call', name: 'Call', fields: [...] },
  { id: 'demo', name: 'Demo', fields: [...] }
]
```

**Same calendar code, different configurations!**

## Database Schema (Flexible)

```sql
calendar_entries
├── id (PK)
├── user_id (FK)
├── date
├── category
├── type (A, B, C)
├── title
├── description
├── color
└── timestamps

calendar_entry_details (Key-Value Store)
├── id (PK)
├── entry_id (FK)
├── detail_key (e.g., "location", "company")
└── detail_value (e.g., "New York", "TechCorp")
```

This schema supports:
- Any number of fields per category
- Different fields for different categories
- Easy querying and filtering
- No schema migrations needed for new fields

## API Endpoints (Generic)

All endpoints work with any category/field structure:

```
GET    /api/calendar/entries?startDate=...&endDate=...&category=...
GET    /api/calendar/entries/:id
POST   /api/calendar/entries
PUT    /api/calendar/entries/:id
DELETE /api/calendar/entries/:id
GET    /api/calendar/categories
```

## Frontend Components (Generic)

### CalendarView
- Accepts config as prop
- Renders categories from config
- Handles month navigation
- Manages state

### AdvancedDetailPanel
- Reads category config
- Generates form fields dynamically
- Validates based on field definitions
- Submits all details to API

### useCalendarData Hook
- Generic API calls
- Works with any field structure
- Handles loading/error states

## Extension Points

### Add New Field Type
```javascript
// In AdvancedDetailPanel.jsx
case 'colorpicker':
  return <ColorPickerInput value={value} onChange={...} />;
```

### Add Custom Validation
```javascript
const field = {
  name: 'email',
  validate: (value) => {
    if (!value.includes('@')) return 'Invalid email';
  }
};
```

### Add Custom Rendering
```javascript
const field = {
  name: 'custom',
  render: (value, onChange) => <CustomComponent {...} />
};
```

## Performance

- **Initial Load**: Config loaded once
- **Form Rendering**: O(n) where n = number of fields
- **API Calls**: Optimized with indexes
- **Database Queries**: Indexed by user_id and date

## Security

- ✅ User authentication required
- ✅ User can only access own entries
- ✅ SQL injection prevention (parameterized queries)
- ✅ Input validation on backend
- ✅ CSRF protection

## Testing

### Unit Tests
- Test config validation
- Test field rendering
- Test API calls

### Integration Tests
- Test full flow: create → read → update → delete
- Test with different configs
- Test with different field types

### E2E Tests
- Test calendar UI
- Test form submission
- Test data persistence

## Deployment

1. Copy `Calender/` folder to your project
2. Create `config/calendarConfig.js` with your categories
3. Import and use in your pages
4. Run database migration (one-time)
5. Deploy!

## Maintenance

- Update config for new categories
- Update field definitions for new fields
- No code changes needed for most customizations
- Backend handles any field structure automatically

## Conclusion

This architecture makes the calendar:
- **Reusable**: Use in multiple projects
- **Maintainable**: Easy to update
- **Scalable**: Grows with your needs
- **Flexible**: Adapts to any use case

The key insight: **Configuration drives functionality, not code.**

