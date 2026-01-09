import express from 'express'
import db from '../database.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// Get all plank records for a user
router.get('/records', authenticateToken, (req, res) => {
  try {
    const records = db.prepare(
      'SELECT day_of_year, year, completed, completed_at FROM plank_records WHERE user_id = ? AND year = ?'
    ).all(req.user.id, 2026)

    res.json({ records })
  } catch (error) {
    console.error('Get records error:', error)
    res.status(500).json({ error: 'Failed to fetch records' })
  }
})

// Toggle plank completion
router.post('/toggle', authenticateToken, (req, res) => {
  try {
    const { dayOfYear, year } = req.body

    if (!dayOfYear || !year) {
      return res.status(400).json({ error: 'dayOfYear and year are required' })
    }

    // Check if record exists
    const existing = db.prepare(
      'SELECT * FROM plank_records WHERE user_id = ? AND day_of_year = ? AND year = ?'
    ).get(req.user.id, dayOfYear, year)

    if (existing) {
      // Toggle existing record
      const newCompleted = !existing.completed
      db.prepare(
        'UPDATE plank_records SET completed = ?, completed_at = ? WHERE user_id = ? AND day_of_year = ? AND year = ?'
      ).run(
        newCompleted,
        newCompleted ? new Date().toISOString() : null,
        req.user.id,
        dayOfYear,
        year
      )

      res.json({ 
        message: 'Record updated',
        completed: newCompleted,
        dayOfYear,
        year
      })
    } else {
      // Create new record
      db.prepare(
        'INSERT INTO plank_records (user_id, day_of_year, year, completed, completed_at) VALUES (?, ?, ?, ?, ?)'
      ).run(req.user.id, dayOfYear, year, true, new Date().toISOString())

      res.json({ 
        message: 'Record created',
        completed: true,
        dayOfYear,
        year
      })
    }
  } catch (error) {
    console.error('Toggle error:', error)
    res.status(500).json({ error: 'Failed to toggle record' })
  }
})

export default router
