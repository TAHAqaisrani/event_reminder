const pool = require('../config/db');

// @desc    Get all events for authenticated user
// @route   GET /api/events
// @access  Private
const getEvents = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, title, description, reminder_time, created_at, updated_at
       FROM events
       WHERE user_id = $1
       ORDER BY reminder_time ASC`,
      [req.user.id]
    );
    res.json({ events: result.rows });
  } catch (err) {
    console.error('Get events error:', err.message);
    res.status(500).json({ message: 'Server error fetching events' });
  }
};

// @desc    Get single event by ID
// @route   GET /api/events/:id
// @access  Private
const getEventById = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, title, description, reminder_time, created_at, updated_at
       FROM events WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json({ event: result.rows[0] });
  } catch (err) {
    console.error('Get event error:', err.message);
    res.status(500).json({ message: 'Server error fetching event' });
  }
};

// @desc    Create a new event
// @route   POST /api/events
// @access  Private
const createEvent = async (req, res) => {
  const { title, description, reminder_time } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO events (user_id, title, description, reminder_time)
       VALUES ($1, $2, $3, $4)
       RETURNING id, title, description, reminder_time, created_at, updated_at`,
      [req.user.id, title.trim(), description?.trim() || null, reminder_time]
    );

    res.status(201).json({
      message: 'Event created successfully',
      event: result.rows[0],
    });
  } catch (err) {
    console.error('Create event error:', err.message);
    res.status(500).json({ message: 'Server error creating event' });
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private
const updateEvent = async (req, res) => {
  const { title, description, reminder_time } = req.body;

  try {
    const existing = await pool.query(
      'SELECT id FROM events WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const result = await pool.query(
      `UPDATE events
       SET title = $1, description = $2, reminder_time = $3, updated_at = NOW()
       WHERE id = $4 AND user_id = $5
       RETURNING id, title, description, reminder_time, created_at, updated_at`,
      [title.trim(), description?.trim() || null, reminder_time, req.params.id, req.user.id]
    );

    res.json({
      message: 'Event updated successfully',
      event: result.rows[0],
    });
  } catch (err) {
    console.error('Update event error:', err.message);
    res.status(500).json({ message: 'Server error updating event' });
  }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private
const deleteEvent = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM events WHERE id = $1 AND user_id = $2 RETURNING id',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json({ message: 'Event deleted successfully', id: result.rows[0].id });
  } catch (err) {
    console.error('Delete event error:', err.message);
    res.status(500).json({ message: 'Server error deleting event' });
  }
};

module.exports = { getEvents, getEventById, createEvent, updateEvent, deleteEvent };
