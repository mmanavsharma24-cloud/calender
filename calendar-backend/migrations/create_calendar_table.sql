-- Calendar Entries Table
CREATE TABLE IF NOT EXISTS calendar_entries (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL,
  date DATE NOT NULL,
  category VARCHAR(50) NOT NULL,
  type VARCHAR(10) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  color VARCHAR(7),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL
);

CREATE INDEX IF NOT EXISTS idx_calendar_user_date ON calendar_entries(user_id, date);
CREATE INDEX IF NOT EXISTS idx_calendar_category ON calendar_entries(category);
CREATE INDEX IF NOT EXISTS idx_calendar_deleted ON calendar_entries(deleted_at);

-- Calendar Entry Details
CREATE TABLE IF NOT EXISTS calendar_entry_details (
  id SERIAL PRIMARY KEY,
  entry_id INT NOT NULL,
  detail_key VARCHAR(100) NOT NULL,
  detail_value TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (entry_id) REFERENCES calendar_entries(id) ON DELETE CASCADE
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_entry_detail_key ON calendar_entry_details(entry_id, detail_key);

-- Calendar Categories
CREATE TABLE IF NOT EXISTS calendar_categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  color VARCHAR(7),
  icon VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO calendar_categories (name, color, icon) VALUES
('Training', '#FF6B6B', 'book'),
('JobSite', '#4ECDC4', 'briefcase'),
('Leave', '#95E1D3', 'calendar-check')
ON CONFLICT (name) DO NOTHING;
