/**
 * Calendar Configuration
 * Define categories, fields, and colors for your calendar
 * This makes the calendar reusable across different projects
 */

const calendarConfig = {
  // Define all available categories
  categories: [
    {
      id: 'training',
      name: 'Training',
      color: '#FF6B6B',
      icon: 'book',
      description: 'Training sessions and courses',
      // Fields specific to this category
      fields: [
        {
          name: 'location',
          label: 'Training Location',
          type: 'text',
          placeholder: 'Enter training location',
          required: true
        },
        {
          name: 'company',
          label: 'Company Name',
          type: 'text',
          placeholder: 'Enter company name',
          required: true
        },
        {
          name: 'duration',
          label: 'Duration (hours)',
          type: 'number',
          placeholder: 'e.g., 8',
          required: false
        },
        {
          name: 'instructor',
          label: 'Instructor Name',
          type: 'text',
          placeholder: 'Enter instructor name',
          required: false
        }
      ]
    },
    {
      id: 'jobsite',
      name: 'JobSite',
      color: '#4ECDC4',
      icon: 'briefcase',
      description: 'Job site assignments',
      fields: [
        {
          name: 'consumer',
          label: 'Consumer',
          type: 'text',
          placeholder: 'Enter consumer name',
          required: true
        },
        {
          name: 'jobSiteName',
          label: 'Job Site Name',
          type: 'text',
          placeholder: 'Enter job site name',
          required: true
        },
        {
          name: 'address',
          label: 'Address',
          type: 'text',
          placeholder: 'Enter job site address',
          required: false
        },
        {
          name: 'supervisor',
          label: 'Supervisor',
          type: 'text',
          placeholder: 'Enter supervisor name',
          required: false
        },
        {
          name: 'tasks',
          label: 'Tasks',
          type: 'textarea',
          placeholder: 'Describe tasks to be performed',
          required: false
        }
      ]
    },
    {
      id: 'leave',
      name: 'Leave',
      color: '#95E1D3',
      icon: 'calendar-check',
      description: 'Time off and leave',
      fields: [
        {
          name: 'leaveType',
          label: 'Leave Type',
          type: 'select',
          options: [
            { value: 'sick', label: 'Sick Leave' },
            { value: 'vacation', label: 'Vacation' },
            { value: 'personal', label: 'Personal' },
            { value: 'emergency', label: 'Emergency' },
            { value: 'other', label: 'Other' }
          ],
          required: true
        },
        {
          name: 'reason',
          label: 'Reason',
          type: 'textarea',
          placeholder: 'Enter reason for leave',
          required: true
        },
        {
          name: 'approver',
          label: 'Approver',
          type: 'text',
          placeholder: 'Enter approver name',
          required: false
        }
      ]
    }
  ],

  // Color mapping for entry types (A, B, C)
  typeColors: {
    A: '#FF6B6B',  // Red
    B: '#4ECDC4',  // Blue
    C: '#95E1D3'   // Green
  },

  // Calendar display settings
  display: {
    weekStartDay: 0, // 0 = Sunday, 1 = Monday
    timeFormat: '12h', // '12h' or '24h'
    dateFormat: 'MM/DD/YYYY'
  },

  // API endpoints (can be overridden per project)
  api: {
    baseUrl: 'http://localhost:5000',
    endpoints: {
      entries: '/api/calendar/entries',
      categories: '/api/calendar/categories',
      create: '/api/calendar/entries',
      update: '/api/calendar/entries/:id',
      delete: '/api/calendar/entries/:id'
    }
  }
};

module.exports = calendarConfig;
