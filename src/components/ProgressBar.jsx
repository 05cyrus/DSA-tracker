import './ProgressBar.css'

function ProgressBar({ completed, total, percent }) {
  return (
    <div className="progress-section">
      <div className="progress-stats">
        <h2>📊 Progress</h2>
        <div className="progress-text">
          <span className="progress-number">{percent}%</span>
          <span className="progress-details">
            {completed} of {total} tasks completed
          </span>
        </div>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percent}%` }}></div>
        </div>
      </div>
    </div>
  )
}

export default ProgressBar
