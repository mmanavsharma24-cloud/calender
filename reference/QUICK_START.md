# Quick Start - Using Calendar in Your Project

## 5-Minute Setup

### Step 1: Copy Calendar Folder
```bash
cp -r Calender/ your-project/
```

### Step 2: Create Config File
Create `your-project/config/calendarConfig.js`:

```javascript
const calendarConfig = {
  categories: [
    {
      id: 'training',
      name: 'Training',
      color: '#FF6B6B',
      icon: 'book',
      fields: [
        { name: 'location', label: 'Training Location', type: 'text', required: true },
        { name: 'company', label: 'Company Name', type: 'text', required: true }
      ]
    },
    {
      id: 'jobsite',
      name: 'JobSite',
      color: '#4ECDC4',
      icon: 'briefcase',
      fields: [
        { name: 'consumer', label: 'Consumer', type: 'text', required: true },
        { name: 'jobSiteName', label: 'Job Site Name', type: 'text', required: true }
      ]
    }
  ],
  typeColors: {
    A: '#FF6B6B',
    B: '#4ECDC4',
    C: '#95E1D3'
  },
  api: {
    baseUrl: 'http://localhost:5000'
  }
};

export default calendarConfig;
```

### Step 3: Use in Your Page
```javascript
import Calendar from './Calender/frontend/pages/Calendar';
import calendarConfig from './config/calendarConfig';

function MyPage() {
  return <Calendar config={calendarConfig} />;
}
```

### Step 4: Run Migration
```bash
cd backend
node ../Calender/backend/run-calendar-migration.js
```

### Step 5: Done! 🎉
Your calendar is ready to use!

## Common Customizations

### Change Colors
```javascript
categories: [
  {
    id: 'training',
    color: '#YOUR_COLOR_HEX'
  }
]
```

### Add More Fields
```javascript
fields: [
  { name: 'location', label: 'Location', type: 'text' },
  { name: 'duration', label: 'Duration', type: 'number' },
  { name: 'notes', label: 'Notes', type: 'textarea' }
]
```

### Add New Category
```javascript
categories: [
  // ... existing categories
  {
    id: 'meeting',
    name: 'Meeting',
    color: '#9B59B6',
    fields: [
      { name: 'attendees', label: 'Attendees', type: 'text' },
      { name: 'agenda', label: 'Agenda', type: 'textarea' }
    ]
  }
]
```

### Use Different Field Types
```javascript
fields: [
  { name: 'name', label: 'Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'date', label: 'Date', type: 'date' },
  { name: 'count', label: 'Count', type: 'number' },
  { name: 'notes', label: 'Notes', type: 'textarea' },
  { name: 'status', label: 'Status', type: 'select', 
    options: [
      { value: 'active', label: 'Active' },
      { value: 'inactive', label: 'Inactive' }
    ]
  }
]
```

## Project Examples

### HR Calendar
```javascript
categories: [
  { id: 'vacation', name: 'Vacation', fields: [...] },
  { id: 'training', name: 'Training', fields: [...] },
  { id: 'sick', name: 'Sick Leave', fields: [...] }
]
```

### Sales Calendar
```javascript
categories: [
  { id: 'meeting', name: 'Meeting', fields: [...] },
  { id: 'call', name: 'Call', fields: [...] },
  { id: 'demo', name: 'Demo', fields: [...] }
]
```

### Project Calendar
```javascript
categories: [
  { id: 'milestone', name: 'Milestone', fields: [...] },
  { id: 'deadline', name: 'Deadline', fields: [...] },
  { id: 'review', name: 'Review', fields: [...] }
]
```

## Troubleshooting

### Calendar not showing?
- Check config file exists
- Check API baseUrl is correct
- Check backend is running

### Fields not showing?
- Check category is selected
- Check fields array in config
- Check field types are valid

### Data not saving?
- Check backend logs
- Check database migration ran
- Check auth token is valid

## Next Steps

1. Read `REUSABLE_GUIDE.md` for advanced customization
2. Read `ARCHITECTURE.md` to understand the design
3. Check `backend/README.md` for API details
4. Check `frontend/README.md` for component details

## Support

- 📖 See `REUSABLE_GUIDE.md` for detailed examples
- 🏗️ See `ARCHITECTURE.md` for design patterns
- 🔧 See `backend/README.md` for API reference
- 💻 See `frontend/README.md` for component reference

