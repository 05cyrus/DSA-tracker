import { useState, useEffect } from 'react'
import './InputForm.css'

function InputForm({ onGenerate }) {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [tasksInput, setTasksInput] = useState('')
  const [loadFromCSV, setLoadFromCSV] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  // Load and parse CSV when checkbox is checked
  useEffect(() => {
    if (loadFromCSV) {
      setIsLoading(true)
      setError('')

      fetch('/data/dsa.csv')
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
          }
          return response.text()
        })
        .then((data) => {
          // Parse CSV: split by newlines, trim whitespace, filter empty lines
          const titles = data
            .split('\n')
            .map((line) => line.trim())
            .filter((line) => line.length > 0)

          if (titles.length === 0) {
            throw new Error('No valid titles found in CSV file')
          }

          // Populate textarea with titles
          setTasksInput(titles.join('\n'))
          setIsLoading(false)
        })
        .catch((err) => {
          console.error('Error loading CSV:', err)
          setError(`Failed to load CSV: ${err.message}`)
          setIsLoading(false)
          setLoadFromCSV(false) // Uncheck on error
        })
    } else {
      // Clear textarea when unchecked
      setTasksInput('')
      setError('')
    }
  }, [loadFromCSV])

  const handleSubmit = (e) => {
    e.preventDefault()
    onGenerate(startDate, endDate, tasksInput)
  }

  return (
    <form className="input-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h2>📝 Setup Your Calendar</h2>

        <div className="form-group">
          <label htmlFor="start-date">Start Date</label>
          <input
            id="start-date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="end-date">End Date</label>
          <input
            id="end-date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <div className="csv-loader">
            <label htmlFor="load-csv" className="checkbox-label">
              <input
                id="load-csv"
                type="checkbox"
                checked={loadFromCSV}
                onChange={(e) => setLoadFromCSV(e.target.checked)}
                disabled={isLoading}
              />
              <span>{isLoading ? '⏳ Loading DSA titles...' : ' Load DSA titles from CSV'}</span>
            </label>
            {error && <small className="error-message">{error}</small>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="tasks">Tasks (one per line)</label>
          <textarea
            id="tasks"
            value={tasksInput}
            onChange={(e) => setTasksInput(e.target.value)}
            placeholder="Task 1&#10;Task 2&#10;Task 3&#10;..."
            required
            rows={8}
          />
          <small>Added {tasksInput.split('\n').filter((t) => t.trim()).length} tasks</small>
        </div>

        <button type="submit" className="btn-generate">
          ✨ Generate Calendar
        </button>
      </div>
    </form>
  )
}

export default InputForm
