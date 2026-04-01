import dayjs from 'dayjs'
import { useState } from 'react'
import TaskItem from './TaskItem'
import './DayCard.css'

function DayCard({ day, dayIndex, onTaskToggle, onTaskReorder, onMoveTask, draggedTask, setDraggedTask }) {
  const [draggedIndex, setDraggedIndex] = useState(null)
  const dateObj = dayjs(day.date)
  const dayName = dateObj.format('ddd')
  const dayDate = dateObj.format('DD MMM')

  const handleDragStart = (e, taskIndex, taskId) => {
    setDraggedIndex(taskIndex)
    setDraggedTask({ dayIndex, taskIndex, taskId })
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, dropIndex) => {
    e.preventDefault()
    if (!draggedTask) return

    const { dayIndex: sourceDayIndex, taskIndex: sourceTaskIndex } = draggedTask

    if (sourceDayIndex === dayIndex) {
      // Reorder within same day
      const newTasks = [...day.tasks]
      const [movedTask] = newTasks.splice(sourceTaskIndex, 1)
      newTasks.splice(dropIndex, 0, movedTask)
      onTaskReorder(dayIndex, newTasks)
    } else {
      // Move between days
      onMoveTask(sourceDayIndex, dayIndex, draggedTask.taskId)
    }

    setDraggedTask(null)
    setDraggedIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedTask(null)
    setDraggedIndex(null)
  }

  return (
    <div className="day-card">
      <div className="day-header">
        <div className="day-date">
          <span className="day-name">{dayName}</span>
          <span className="day-number">{dayDate}</span>
        </div>
        <div className="day-stats">
          {day.tasks.length > 0 && (
            <span className="task-count">
              {day.tasks.filter((t) => t.completed).length}/{day.tasks.length}
            </span>
          )}
        </div>
      </div>

      <div className="tasks-container">
        {day.tasks.length === 0 ? (
          <p className="no-tasks">No tasks for this day</p>
        ) : (
          day.tasks.map((task, taskIndex) => (
            <div
              key={task.id}
              draggable
              onDragStart={(e) => handleDragStart(e, taskIndex, task.id)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, taskIndex)}
              onDragEnd={handleDragEnd}
              className={`task-wrapper ${draggedIndex === taskIndex ? 'dragging' : ''}`}
            >
              <TaskItem
                task={task}
                onToggle={() => onTaskToggle(dayIndex, task.id)}
                dayDate={dateObj}
              />
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default DayCard
