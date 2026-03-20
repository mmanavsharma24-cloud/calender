# Making the Calendar Reusable Across Projects

## Overview

The calendar is designed to be highly configurable and reusable. Instead of hardcoding categories and fields, everything is driven by configuration.

## How to Use in Different Projects

### Step 1: Create Your Project-Specific Config

Create a `calendarConfig.js` file in your project:

```javascript
// myproject/config/calendarConfig.js
const calendarConfig = {
  categories: [
    {
      id: 'meeting',
      name: 'Meeting',
      color: '#FF6B6B',
      icon: 'users',
      fields: [
        {
          name: 'attendees',
          label: 'Attendees',
          type: 'text',
          required: true
        },
        {
          name: 'location',
          label: 'Location',
          type: 'text',
          required: false
        },
        {
          name: 'agenda',
          label: 'Agenda',
          type: 'textarea',
          required: true
        }
      ]
    },
    {
      id: 'deadline',
      name: 'Deadline',
      color: '#4ECDC4',
      icon: 'clock',
      fields: [
        {
          name: 'project',
          label: 'Project Name',
          type: 'text',
          required: true
        },
        {
          name: 'deliverable',
          label: 'Deliverable',
          type: 'text',
          required: true
        }
      ]
    }
  ],
  typeColors: {
    A: '#FF6B6B',
    B: '#4ECDC4',
    C: '#95E1D3'
  },
  api: {
    baseUrl: 'http://your-api.com',
    endpoints: {
      entries: '/api/calendar/entries',
      categories: '/api/calendar/categories'
    }
  }
};

export default calendarConfig;
```

### Step 2: Import and Use in Your Project

```javascript
// myproject/pages/Calendar.js
import CalendarView from '../Calender/frontend/components/CalendarView';
import calendarConfig from '../config/calendarConfig';

function Calendar() {
  return (
    <CalendarView 
      config={calendarConfig}
      apiBaseUrl={calendarConfig.api.baseUrl}
    />
  );
}
```

### Step 3: Backend Configuration

The backend automatically handles any category and fields you define. The `calendar_entry_details` table stores key-value pairs, so it's flexible for any field structure.

## Configuration Options

### Category Object

```javascript
{
  id: 'unique-id',           // Unique identifier
  name: 'Display Name',      // Shown in UI
  color: '#FF6B6B',          // Hex color
  icon: 'icon-name',         // Icon identifier
  description: 'Description', // Optional description
  fields: [...]              // Array of field definitions
}
```

### Field Object

```javascript
{
  name: 'field-key',         // Key for storing in details
  label: 'Field Label',      // Shown in form
  type: 'text',              // text, number, textarea, select, date, email, etc.
  placeholder: 'Help text',  // Optional placeholder
  required: true,            // Is field required?
  options: [                 // For select type only
    { value: 'val1', label: 'Label 1' },
    { value: 'val2', label: 'Label 2' }
  ]
}
```

## Field Types Supported

- **text**: Single line text input
- **number**: Numeric input
- **email**: Email input
- **date**: Date picker
- **textarea**: Multi-line text
- **select**: Dropdown with options
- **checkbox**: Boolean checkbox
- **radio**: Radio button group

## Example: HR Management System

```javascript
const hrCalendarConfig = {
  categories: [
    {
      id: 'vacation',
      name: 'Vacation',
      color: '#FF6B6B',
      fields: [
        { name: 'days', label: 'Number of Days', type: 'number', required: true },
        { name: 'reason', label: 'Reason', type: 'textarea', required: false },
        { name: 'approver', label: 'Approver', type: 'text', required: true }
      ]
    },
    {
      id: 'training',
      name: 'Training',
      color: '#4ECDC4',
      fields: [
        { name: 'course', label: 'Course Name', type: 'text', required: true },
        { name: 'provider', label: 'Training Provider', type: 'text', required: true },
        { name: 'cost', label: 'Cost', type: 'number', required: false }
      ]
    }
  ]
};
```

## Example: Project Management System

```javascript
const pmCalendarConfig = {
  categories: [
    {
      id: 'milestone',
      name: 'Milestone',
      color: '#FF6B6B',
      fields: [
        { name: 'project', label: 'Project', type: 'text', required: true },
        { name: 'deliverable', label: 'Deliverable', type: 'text', required: true },
        { name: 'status', label: 'Status', type: 'select', 
          options: [
            { value: 'planned', label: 'Planned' },
            { value: 'in-progress', label: 'In Progress' },
            { value: 'completed', label: 'Completed' }
          ],
          required: true
        }
      ]
    },
    {
      id: 'review',
      name: 'Review',
      color: '#4ECDC4',
      fields: [
        { name: 'reviewer', label: 'Reviewer', type: 'text', required: true },
        { name: 'items', label: 'Items to Review', type: 'textarea', required: true }
      ]
    }
  ]
};
```

## Backend Flexibility

The backend stores all details in `calendar_entry_details` table as key-value pairs:

```
entry_id | detail_key    | detail_value
---------|---------------|------------------
1        | location      | New York
1        | company       | TechCorp
1        | duration      | 8
2        | consumer      | ABC Corp
2        | jobSiteName   | Site A
```

This means:
- ✅ Add new fields without database changes
- ✅ Different categories can have different fields
- ✅ Easy to query and filter by any field
- ✅ Scalable for future requirements

## API Integration

The calendar automatically:
1. Sends all details to the backend
2. Stores them in the flexible key-value table
3. Retrieves them when fetching entries
4. Reconstructs the details object on the frontend

## Customization Examples

### Add Custom Validation

```javascript
const field = {
  name: 'email',
  label: 'Email',
  type: 'email',
  validate: (value) => {
    if (!value.includes('@')) return 'Invalid email';
    return null;
  }
};
```

### Add Custom Styling

```javascript
const category = {
  id: 'urgent',
  name: 'Urgent',
  color: '#FF0000',
  customClass: 'urgent-entry',
  fields: [...]
};
```

### Add Conditional Fields

```javascript
const fields = [
  {
    name: 'type',
    label: 'Type',
    type: 'select',
    options: [
      { value: 'internal', label: 'Internal' },
      { value: 'external', label: 'External' }
    ]
  },
  {
    name: 'externalCompany',
    label: 'Company Name',
    type: 'text',
    showIf: (formData) => formData.details.type === 'external'
  }
];
```

## Migration from Current Setup

If you're currently using the hardcoded calendar:

1. Create a `calendarConfig.js` with your current categories
2. Update the DetailPanel to use the config
3. Update the backend to read from config (optional)
4. Test with your existing data

## Performance Considerations

- Categories are loaded once on component mount
- Fields are rendered dynamically (no performance impact)
- Details are stored efficiently in key-value format
- Queries are indexed by user_id and date

## Security

- All user inputs are validated on the backend
- SQL injection is prevented by parameterized queries
- Authorization checks ensure users can only access their own entries
- CSRF protection is handled by the auth middleware

## Future Enhancements

- [ ] Add field-level permissions
- [ ] Add custom field types (file upload, color picker, etc.)
- [ ] Add field dependencies and conditional logic
- [ ] Add field validation rules
- [ ] Add custom field rendering
- [ ] Add field templates for quick setup

## Support

For issues or questions about the reusable calendar:
1. Check the examples in this guide
2. Review the config structure
3. Test with a simple config first
4. Gradually add complexity

