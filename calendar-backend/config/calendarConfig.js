const calendarConfig = {
  categories: [
    {
      id: 'training',
      name: 'Training',
      color: '#FF6B6B',
      fields: [
        { name: 'location', label: 'Training Location', type: 'text', required: true, placeholder: 'Enter training location' },
        { name: 'company', label: 'Company Name', type: 'text', required: true, placeholder: 'Enter company name' }
      ]
    },
    {
      id: 'jobsite',
      name: 'JobSite',
      color: '#3B82F6',
      fields: [
        { name: 'consumer', label: 'Consumer', type: 'text', required: true, placeholder: 'Enter consumer name' },
        { name: 'jobSiteName', label: 'Job Site Name', type: 'text', required: true, placeholder: 'Enter job site name' }
      ]
    },
    {
      id: 'leave',
      name: 'Leave',
      color: '#10B981',
      fields: [
        { name: 'leaveType', label: 'Leave Type', type: 'select', required: true, 
          options: [
            { value: 'sick', label: 'Sick Leave' },
            { value: 'vacation', label: 'Vacation' },
            { value: 'personal', label: 'Personal' }
          ]
        }
      ]
    }
  ]
};

module.exports = calendarConfig;
