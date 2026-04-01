import dayjs from 'dayjs'
import './TaskItem.css'

function TaskItem({ task, onToggle, dayDate }) {
  // Determine if task is on today or a past date
  const isToday = dayjs(dayDate).isSame(dayjs(), 'day')
  const isPastOrToday = !dayjs(dayDate).isAfter(dayjs(), 'day')
  const isEditable = isPastOrToday

  const handleChange = () => {
    if (isEditable) {
      onToggle()
    }
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''} ${!isEditable ? 'disabled' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleChange}
        disabled={!isEditable}
        className="task-checkbox"
        aria-label={task.title}
        aria-disabled={!isEditable}
      />
      <span className="task-title">{task.title}</span>
      <span className="drag-handle">⋮⋮</span>
    </div>
  )
}

export default TaskItem
