import './TaskItem.css'

function TaskItem({ task, onToggle }) {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={onToggle}
        className="task-checkbox"
        aria-label={task.title}
      />
      <span className="task-title">{task.title}</span>
      <span className="drag-handle">⋮⋮</span>
    </div>
  )
}

export default TaskItem
