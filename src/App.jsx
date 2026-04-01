import { useState, useEffect } from 'react'
import dayjs from 'dayjs'
import './App.css'
import TaskCalendar from './components/TaskCalendar'
import InputForm from './components/InputForm'

function App() {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [tasksInput, setTasksInput] = useState('')
  const [calendarData, setCalendarData] = useState([])
  const [showCalendar, setShowCalendar] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('taskCalendarData')
    if (saved) {
      try {
        const data = JSON.parse(saved)
        setStartDate(data.startDate)
        setEndDate(data.endDate)
        setTasksInput(data.tasksInput)
        setCalendarData(data.calendarData)
        setShowCalendar(true)
      } catch (e) {
        console.error('Error loading saved data:', e)
      }
    }
  }, [])

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (calendarData.length > 0) {
      const dataToSave = {
        startDate,
        endDate,
        tasksInput,
        calendarData
      }
      localStorage.setItem('taskCalendarData', JSON.stringify(dataToSave))
    }
  }, [calendarData, startDate, endDate, tasksInput])

  const handleGenerateCalendar = (start, end, tasks) => {
    if (!start || !end || !tasks.trim()) {
      alert('Please fill in all fields')
      return
    }

    const startDayjs = dayjs(start)
    const endDayjs = dayjs(end)

    if (endDayjs.isBefore(startDayjs)) {
      alert('End date must be after start date')
      return
    }

    // Calculate days (inclusive)
    const totalDays = endDayjs.diff(startDayjs, 'days') + 1

    // Parse tasks
    const taskList = tasks
      .split('\n')
      .map((task) => task.trim())
      .filter((task) => task.length > 0)

    const totalTasks = taskList.length

    if (totalTasks === 0) {
      alert('Please enter at least one task')
      return
    }

    // Distribute tasks evenly
    const tasksPerDay = Math.floor(totalTasks / totalDays)
    const extraTasks = totalTasks % totalDays

    const calendar = []
    let taskIndex = 0

    for (let i = 0; i < totalDays; i++) {
      const currentDate = startDayjs.add(i, 'days')
      const tasksForThisDay = tasksPerDay + (i < extraTasks ? 1 : 0)

      const dayTasks = []
      for (let j = 0; j < tasksForThisDay; j++) {
        if (taskIndex < totalTasks) {
          dayTasks.push({
            id: `task-${i}-${j}-${Date.now()}`,
            title: taskList[taskIndex],
            completed: false
          })
          taskIndex++
        }
      }

      calendar.push({
        date: currentDate.format('YYYY-MM-DD'),
        tasks: dayTasks
      })
    }

    setStartDate(start)
    setEndDate(end)
    setTasksInput(tasks)
    setCalendarData(calendar)
    setShowCalendar(true)
  }

  const handleTaskToggle = (dayIndex, taskId) => {
    const updatedCalendar = [...calendarData]
    const taskIndex = updatedCalendar[dayIndex].tasks.findIndex(
      (t) => t.id === taskId
    )
    if (taskIndex !== -1) {
      updatedCalendar[dayIndex].tasks[taskIndex].completed =
        !updatedCalendar[dayIndex].tasks[taskIndex].completed
      setCalendarData(updatedCalendar)
    }
  }

  const handleTaskReorder = (dayIndex, newTasks) => {
    const updatedCalendar = [...calendarData]
    updatedCalendar[dayIndex].tasks = newTasks
    setCalendarData(updatedCalendar)
  }

  const handleMoveTask = (fromDayIndex, toDAyIndex, taskId) => {
    const updatedCalendar = [...calendarData]
    const task = updatedCalendar[fromDayIndex].tasks.find(
      (t) => t.id === taskId
    )
    if (task) {
      updatedCalendar[fromDayIndex].tasks = updatedCalendar[fromDayIndex].tasks.filter(
        (t) => t.id !== taskId
      )
      updatedCalendar[toDAyIndex].tasks.push(task)
      setCalendarData(updatedCalendar)
    }
  }

  const handleClear = () => {
    setCalendarData([])
    setShowCalendar(false)
    setStartDate('')
    setEndDate('')
    setTasksInput('')
    localStorage.removeItem('taskCalendarData')
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📅 Daily Task Calendar</h1>
        <p>Distribute tasks evenly across your dates</p>
      </header>

      <main className="app-main">
        {!showCalendar ? (
          <InputForm onGenerate={handleGenerateCalendar} />
        ) : (
          <>
            <TaskCalendar
              calendarData={calendarData}
              onTaskToggle={handleTaskToggle}
              onTaskReorder={handleTaskReorder}
              onMoveTask={handleMoveTask}
            />
            <button className="btn-new-calendar" onClick={() => setShowCalendar(false)}>
              ← New Calendar
            </button>
          </>
        )}
      </main>

      {showCalendar && (
        <button className="btn-clear-all" onClick={handleClear}>
          🗑️ Clear All
        </button>
      )}
    </div>
  )
}

export default App
