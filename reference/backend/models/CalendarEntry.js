const db = require('../../../backend/config/database');

class CalendarEntry {
  // Create a new calendar entry
  static async create(userId, entryData) {
    const { date, category, type, title, description, color, details } = entryData;
    
    try {
      const query = `
        INSERT INTO calendar_entries 
        (user_id, date, category, type, title, description, color)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING id
      `;
      
      const result = await db.query(query, [
        userId,
        date,
        category,
        type,
        title,
        description,
        color
      ]);
      
      const entryId = result.rows[0].id;
      
      // Insert category-specific details
      if (details && Object.keys(details).length > 0) {
        for (const [key, value] of Object.entries(details)) {
          await this.addDetail(entryId, key, value);
        }
      }
      
      return { id: entryId, ...entryData };
    } catch (error) {
      throw new Error(`Failed to create calendar entry: ${error.message}`);
    }
  }

  // Get entries for a user in a date range
  static async getByDateRange(userId, startDate, endDate, category = null) {
    try {
      let query = `
        SELECT ce.id, ce.user_id, ce.date, ce.category, ce.type, ce.title, 
               ce.description, ce.color, ce.created_at, ce.updated_at, ce.deleted_at,
               json_object_agg(ced.detail_key, ced.detail_value) as details
        FROM calendar_entries ce
        LEFT JOIN calendar_entry_details ced ON ce.id = ced.entry_id
        WHERE ce.user_id = $1 
        AND ce.date BETWEEN $2 AND $3
        AND ce.deleted_at IS NULL
      `;
      
      const params = [userId, startDate, endDate];
      let paramCount = 3;
      
      if (category) {
        paramCount++;
        query += ` AND ce.category = $${paramCount}`;
        params.push(category);
      }
      
      query += ` GROUP BY ce.id ORDER BY ce.date ASC`;
      
      const result = await db.query(query, params);
      
      // Parse details back to objects
      return result.rows.map(entry => ({
        ...entry,
        details: entry.details || {}
      }));
    } catch (error) {
      throw new Error(`Failed to fetch calendar entries: ${error.message}`);
    }
  }

  // Get single entry
  static async getById(entryId) {
    try {
      const query = `
        SELECT ce.id, ce.user_id, ce.date, ce.category, ce.type, ce.title, 
               ce.description, ce.color, ce.created_at, ce.updated_at, ce.deleted_at,
               json_object_agg(ced.detail_key, ced.detail_value) as details
        FROM calendar_entries ce
        LEFT JOIN calendar_entry_details ced ON ce.id = ced.entry_id
        WHERE ce.id = $1 AND ce.deleted_at IS NULL
        GROUP BY ce.id
      `;
      
      const result = await db.query(query, [entryId]);
      
      if (result.rows.length === 0) return null;
      
      const entry = result.rows[0];
      return {
        ...entry,
        details: entry.details || {}
      };
    } catch (error) {
      throw new Error(`Failed to fetch calendar entry: ${error.message}`);
    }
  }

  // Update entry
  static async update(entryId, updateData) {
    const { date, category, type, title, description, color, details } = updateData;
    
    try {
      const query = `
        UPDATE calendar_entries 
        SET date = $1, category = $2, type = $3, title = $4, description = $5, color = $6, updated_at = NOW()
        WHERE id = $7
      `;
      
      await db.query(query, [date, category, type, title, description, color, entryId]);
      
      // Update details
      if (details) {
        await db.query('DELETE FROM calendar_entry_details WHERE entry_id = $1', [entryId]);
        for (const [key, value] of Object.entries(details)) {
          await this.addDetail(entryId, key, value);
        }
      }
      
      return this.getById(entryId);
    } catch (error) {
      throw new Error(`Failed to update calendar entry: ${error.message}`);
    }
  }

  // Soft delete
  static async delete(entryId) {
    try {
      const query = `UPDATE calendar_entries SET deleted_at = NOW() WHERE id = $1`;
      await db.query(query, [entryId]);
      return true;
    } catch (error) {
      throw new Error(`Failed to delete calendar entry: ${error.message}`);
    }
  }

  // Add detail
  static async addDetail(entryId, key, value) {
    const query = `
      INSERT INTO calendar_entry_details (entry_id, detail_key, detail_value)
      VALUES ($1, $2, $3)
      ON CONFLICT (entry_id, detail_key) DO UPDATE SET detail_value = $3
    `;
    await db.query(query, [entryId, key, value]);
  }

  // Get categories
  static async getCategories() {
    try {
      const query = `SELECT * FROM calendar_categories ORDER BY name`;
      const result = await db.query(query);
      return result.rows;
    } catch (error) {
      throw new Error(`Failed to fetch categories: ${error.message}`);
    }
  }
}

module.exports = CalendarEntry;
