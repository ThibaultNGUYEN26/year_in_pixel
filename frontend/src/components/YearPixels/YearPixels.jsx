import { useState, useEffect } from 'react'
import './YearPixels.css'
import { getPlankRecords, togglePlankDay } from '../../services/api'

const YearPixels = ({ username, token, onLogout }) => {
  const [completedDays, setCompletedDays] = useState({})
  const [loading, setLoading] = useState(true)
  const currentYear = 2026

  // Load saved data from backend
  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const records = await getPlankRecords(token)
        const daysMap = {}
        records.forEach(record => {
          if (record.completed) {
            daysMap[record.day_of_year] = true
          }
        })
        setCompletedDays(daysMap)
      } catch (error) {
        console.error('Failed to fetch records:', error)
        // If token is invalid, logout
        if (error.message.includes('token')) {
          onLogout()
        }
      } finally {
        setLoading(false)
      }
    }

    fetchRecords()
  }, [token, onLogout])

  // Calculate plank duration for a given day of the year
  const getPlankDuration = (dayOfYear) => {
    return dayOfYear * 10 // Start at 10s on day 1, +10s each day
  }

  // Get day of year (1-365/366)
  const getDayOfYear = (date) => {
    const start = new Date(date.getFullYear(), 0, 0)
    const diff = date - start
    const oneDay = 1000 * 60 * 60 * 24
    return Math.floor(diff / oneDay)
  }

  // Check if a date is a leap year
  const isLeapYear = (year) => {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
  }

  const daysInYear = isLeapYear(currentYear) ? 366 : 365
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ]

  const daysInMonth = [31, isLeapYear(currentYear) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

  const toggleDay = async (dayOfYear) => {
    try {
      // Optimistic update
      setCompletedDays(prev => ({
        ...prev,
        [dayOfYear]: !prev[dayOfYear]
      }))

      // Call backend
      await togglePlankDay(token, dayOfYear, currentYear)
    } catch (error) {
      console.error('Failed to toggle day:', error)
      // Revert on error
      setCompletedDays(prev => ({
        ...prev,
        [dayOfYear]: !prev[dayOfYear]
      }))
      alert('Failed to update. Please try again.')
    }
  }

  const formatTime = (seconds) => {
    if (seconds < 60) return `${seconds}s`
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`
  }

  const today = getDayOfYear(new Date())

  let dayCounter = 1

  if (loading) {
    return (
      <div className="year-pixels-container">
        <div className="loading">Loading your plank data...</div>
      </div>
    )
  }

  return (
    <div className="year-pixels-container">
      <header className="header">
        <div className="user-bar">
          <span className="welcome-text">Welcome, {username}!</span>
          <button onClick={onLogout} className="logout-button">Logout</button>
        </div>
        <h1>🏋️ Year in Pixels - Plank Challenge {currentYear}</h1>
        <p className="subtitle">Starting at 10 seconds, adding 10 seconds each day</p>
        <div className="stats">
          <div className="stat">
            <span className="stat-label">Completed:</span>
            <span className="stat-value">{Object.values(completedDays).filter(Boolean).length} / {daysInYear} days</span>
          </div>
          <div className="stat">
            <span className="stat-label">Today's Goal:</span>
            <span className="stat-value">{formatTime(getPlankDuration(today))}</span>
          </div>
        </div>
      </header>

      <div className="calendar">
        {months.map((month, monthIndex) => {
          const monthDays = []
          for (let day = 1; day <= daysInMonth[monthIndex]; day++) {
            const currentDayOfYear = dayCounter
            const isToday = currentDayOfYear === today
            const isCompleted = completedDays[currentDayOfYear]
            const isFuture = currentDayOfYear > today

            monthDays.push(
              <div
                key={currentDayOfYear}
                className={`pixel ${isCompleted ? 'completed' : ''} ${isToday ? 'today' : ''} ${isFuture ? 'future' : ''}`}
                onClick={() => !isFuture && toggleDay(currentDayOfYear)}
                title={`${month} ${day} - ${formatTime(getPlankDuration(currentDayOfYear))}`}
              >
                <span className="day-number">{day}</span>
              </div>
            )
            dayCounter++
          }

          return (
            <div key={month} className="month">
              <div className="month-label">{month}</div>
              <div className="month-grid">
                {monthDays}
              </div>
            </div>
          )
        })}
      </div>

      <div className="legend">
        <div className="legend-item">
          <div className="pixel legend-pixel"></div>
          <span>Not completed</span>
        </div>
        <div className="legend-item">
          <div className="pixel legend-pixel completed"></div>
          <span>Completed</span>
        </div>
        <div className="legend-item">
          <div className="pixel legend-pixel today"></div>
          <span>Today</span>
        </div>
        <div className="legend-item">
          <div className="pixel legend-pixel future"></div>
          <span>Future</span>
        </div>
      </div>
    </div>
  )
}

export default YearPixels
