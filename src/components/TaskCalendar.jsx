import dayjs from 'dayjs'
import { useState } from 'react'
import DayCard from './DayCard'
import ProgressBar from './ProgressBar'
import './TaskCalendar.css'

function TaskCalendar({ calendarData, onTaskToggle, onTaskReorder, onMoveTask }) {
  const [draggedTask, setDraggedTask] = useState(null)

  // Calculate progress
  const totalTasks = calendarData.reduce((sum, day) => sum + day.tasks.length, 0)
  const completedTasks = calendarData.reduce(
    (sum, day) => sum + day.tasks.filter((t) => t.completed).length,
    0
  )
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  return (
    <div className="task-calendar">
      <ProgressBar completed={completedTasks} total={totalTasks} percent={progressPercent} />

      <div className="calendar-grid">
        {calendarData.map((day, dayIndex) => (
          <DayCard
            key={day.date}
            day={day}
            dayIndex={dayIndex}
            onTaskToggle={onTaskToggle}
            onTaskReorder={onTaskReorder}
            onMoveTask={onMoveTask}
            draggedTask={draggedTask}
            setDraggedTask={setDraggedTask}
          />
        ))}
      </div>
    </div>
  )
}

export default TaskCalendar
