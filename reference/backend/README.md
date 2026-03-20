# Calendar Backend

Backend API for the reusable calendar module.

## Setup

### 1. Database Migration

Run the migration to create tables:

```bash
node ../backend/run-migration.js < migrations/create_calendar_table.sql
```

Or manually execute `migrations/create_calendar_table.sql` in your database.

### 2. Add Routes to Main Server

In your main `backend/server.js`:

```javascript
const calendarRoutes = require('../Calender/backend/routes/calendarRoutes');
app.use('/api/calendar', calendarRoutes);
```

### 3. Ensure Auth Middleware

The calendar routes require authentication. Make sure your auth middleware is properly configured.

## API Endpoints

### Get Entries
```
GET /api/calendar/entries?startDate=2026-03-01&endDate=2026-03-31&category=Training
```

Query Parameters:
- `startDate` (required): YYYY-MM-DD format
- `endDate` (required): YYYY-MM-DD format
- `category` (optional): Filter by category name

Response:
```json
[
  {
    "id": 1,
    "user_id": 1,
    "date": "2026-03-15",
    "category": "Training",
    "type": "A",
    "title": "React Workshop",
    "description": "Advanced React patterns",
    "color": "#FF6B6B",
    "details": {
      "location": "New York",
      "company": "TechCorp"
    }
  }
]
```

### Get Single Entry
```
GET /api/calendar/entries/:id
```

### Create Entry
```
POST /api/calendar/entries
Content-Type: application/json

{
  "date": "2026-03-15",
  "category": "Training",
  "type": "A",
  "title": "React Workshop",
  "description": "Advanced React patterns",
  "color": "#FF6B6B",
  "details": {
    "location": "New York",
    "company": "TechCorp"
  }
}
```

### Update Entry
```
PUT /api/calendar/entries/:id
Content-Type: application/json

{
  "date": "2026-03-16",
  "title": "Updated Title",
  "details": {
    "location": "Boston"
  }
}
```

### Delete Entry
```
DELETE /api/calendar/entries/:id
```

### Get Categories
```
GET /api/calendar/categories
```

Response:
```json
[
  {
    "id": 1,
    "name": "Training",
    "color": "#FF6B6B",
    "icon": "book"
  },
  {
    "id": 2,
    "name": "JobSite",
    "color": "#4ECDC4",
    "icon": "briefcase"
  },
  {
    "id": 3,
    "name": "Leave",
    "color": "#95E1D3",
    "icon": "calendar-check"
  }
]
```

## Data Model

### calendar_entries
- `id`: Primary key
- `user_id`: Foreign key to users table
- `date`: Entry date
- `category`: Category name (Training, JobSite, Leave)
- `type`: Color type (A, B, C)
- `title`: Entry title
- `description`: Optional description
- `color`: Hex color code
- `created_at`: Timestamp
- `updated_at`: Timestamp
- `deleted_at`: Soft delete timestamp

### calendar_entry_details
- `id`: Primary key
- `entry_id`: Foreign key to calendar_entries
- `detail_key`: Key name (e.g., "location", "company")
- `detail_value`: Value

### calendar_categories
- `id`: Primary key
- `name`: Category name
- `color`: Hex color code
- `icon`: Icon name

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad request
- `403`: Unauthorized
- `404`: Not found
- `500`: Server error

Error response format:
```json
{
  "error": "Error message"
}
```
