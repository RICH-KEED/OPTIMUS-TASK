import React, { useState, useEffect } from 'react'
import './App.css'

interface Task {
  id: string
  title: string
  description: string
  progress: number
  deadline?: string
  type?: string
  status: 'pending' | 'in-progress' | 'completed'
}

// Helper function to check if task is overdue
const isTaskOverdue = (deadline: string): boolean => {
  try {
    // Parse deadline in format like "MAR 18, 2045"
    const months: { [key: string]: number } = {
      'JAN': 0, 'FEB': 1, 'MAR': 2, 'APR': 3, 'MAY': 4, 'JUN': 5,
      'JUL': 6, 'AUG': 7, 'SEP': 8, 'OCT': 9, 'NOV': 10, 'DEC': 11
    }
    
    const parts = deadline.split(' ')
    if (parts.length !== 3) return false
    
    const month = months[parts[0].toUpperCase()]
    const day = parseInt(parts[1].replace(',', ''))
    const year = parseInt(parts[2])
    
    if (isNaN(month) || isNaN(day) || isNaN(year)) return false
    
    const deadlineDate = new Date(year, month, day)
    const today = new Date()
    
    return deadlineDate < today
  } catch {
    return false
  }
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'NIGHTFALL',
      description: 'Stealth operation',
      progress: 65,
      deadline: 'MAR 18, 2045',
      type: 'STEALTH',
      status: 'in-progress'
    },
    {
      id: '2',
      title: 'VELOCITY',
      description: 'Speed optimization',
      progress: 36,
      deadline: 'OCT 04, 2045',
      type: 'OPTIMIZATION',
      status: 'in-progress'
    },
    {
      id: '3',
      title: 'BLACKOUT',
      description: 'System shutdown protocol',
      progress: 45,
      deadline: 'JAN 12, 2047',
      type: 'SABOTAGE',
      status: 'pending'
    },
    {
      id: '4',
      title: 'WARHAMMER',
      description: 'Heavy assault preparation',
      progress: 80,
      deadline: 'JUN 22, 2044',
      type: 'ASSAULT',
      status: 'in-progress'
    }
  ])

  const [efficiency, setEfficiency] = useState(98)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDescription, setNewTaskDescription] = useState('')
  const [newTaskDeadline, setNewTaskDeadline] = useState('')
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null)

  // Calculate efficiency based on average progress
  useEffect(() => {
    const totalTasks = tasks.length
    if (totalTasks === 0) {
      setEfficiency(98)
      return
    }
    
    const totalProgress = tasks.reduce((sum, task) => sum + task.progress, 0)
    const averageProgress = totalProgress / totalTasks
    const newEfficiency = Math.round(averageProgress)
    setEfficiency(newEfficiency)
  }, [tasks])

  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        title: newTaskTitle.toUpperCase(),
        description: newTaskDescription || 'New mission',
        progress: 0,
        deadline: newTaskDeadline || undefined,
        status: 'pending'
      }
      setTasks([...tasks, newTask])
      setNewTaskTitle('')
      setNewTaskDescription('')
      setNewTaskDeadline('')
    }
  }

  const updateTaskProgress = (taskId: string, newProgress: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, progress: Math.max(0, Math.min(100, newProgress)) }
        : task
    ))
  }

  const handleEngageAsset = (taskId: string) => {
    setTasks(tasks.map(task => {
      if (task.id === taskId) {
        if (task.progress >= 100) {
          // If task is complete, mark as completed
          return { ...task, status: 'completed' }
        } else {
          // If task is not complete, start working on it (increase progress by 25%)
          const newProgress = Math.min(100, task.progress + 25)
          return { ...task, progress: newProgress, status: 'in-progress' }
        }
      }
      return task
    }))
  }

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId))
  }

  // Split tasks for left and right panels
  const leftTasks = tasks.slice(0, Math.ceil(tasks.length / 2))
  const rightTasks = tasks.slice(Math.ceil(tasks.length / 2))

  return (
    <div className="app">
      {/* Header */}
      <div className="header">
        <div className="header-left">OPTIMUS</div>
        <div className="header-right">TASK CONTROL</div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Left Panel */}
        <div className="panel left-panel">
          {leftTasks.map(task => (
            <TaskCard 
              key={task.id}
              task={task}
              onProgressChange={updateTaskProgress}
              onDelete={deleteTask}
              onEngageAsset={handleEngageAsset}
              expandedTaskId={expandedTaskId}
              setExpandedTaskId={setExpandedTaskId}
            />
          ))}
        </div>

        {/* Central Display */}
        <div className="central-display">
          <div className="efficiency-circle">
            <div className="circle-rings">
              <div className="ring ring-1"></div>
              <div className="ring ring-2"></div>
              <div className="ring ring-3"></div>
            </div>
            <div className="efficiency-content">
              <div className="efficiency-label">EFFICIENCY</div>
              <div className="efficiency-value">{efficiency}%</div>
              <div className={`efficiency-status ${efficiency < 20 ? 'critical' : efficiency < 50 ? 'warning' : efficiency < 80 ? 'caution' : 'nominal'}`}>
                {efficiency < 20 ? 'CRITICAL' : efficiency < 50 ? 'WARNING' : efficiency < 80 ? 'CAUTION' : 'NOMINAL'}
              </div>
            </div>
          </div>
          
          {/* Add Task Form */}
          <div className="add-task-form">
            <input
              type="text"
              placeholder="TASK TITLE"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
            />
            <input
              type="text"
              placeholder="DESCRIPTION"
              value={newTaskDescription}
              onChange={(e) => setNewTaskDescription(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
            />
            <input
              type="text"
              placeholder="DEADLINE (e.g., MAR 18, 2045)"
              value={newTaskDeadline}
              onChange={(e) => setNewTaskDeadline(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
            />
            <button onClick={addTask} className="add-button">
              ADD MISSION
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="panel right-panel">
          {rightTasks.map(task => (
            <TaskCard 
              key={task.id}
              task={task}
              onProgressChange={updateTaskProgress}
              onDelete={deleteTask}
              onEngageAsset={handleEngageAsset}
              expandedTaskId={expandedTaskId}
              setExpandedTaskId={setExpandedTaskId}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

interface TaskCardProps {
  task: Task
  onProgressChange: (taskId: string, progress: number) => void
  onDelete: (taskId: string) => void
  onEngageAsset: (taskId: string) => void
  expandedTaskId: string | null
  setExpandedTaskId: (taskId: string | null) => void
}

function TaskCard({ task, onProgressChange, onDelete, onEngageAsset, expandedTaskId, setExpandedTaskId }: TaskCardProps) {
  const isExpanded = expandedTaskId === task.id
  const isOverdue = task.deadline ? isTaskOverdue(task.deadline) : false

  const handleToggleExpand = () => {
    if (isExpanded) {
      setExpandedTaskId(null) // Close this task
    } else {
      setExpandedTaskId(task.id) // Open this task, close others
    }
  }

  return (
    <div className={`task-card ${isExpanded ? 'expanded' : 'compact'} ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-header" onClick={handleToggleExpand}>
        <div className="task-title">{task.title}</div>
        <div className="task-header-right">
          <div className="task-progress-mini">{task.progress}%</div>
          <button 
            className="delete-button"
            onClick={(e) => {
              e.stopPropagation()
              onDelete(task.id)
            }}
          >
            ×
          </button>
        </div>
      </div>
      
      {isExpanded && (
        <div className="task-details">
          {task.type && (
            <div className="task-type">{task.type}</div>
          )}
          
          <div className="task-description">{task.description}</div>
          
          {task.deadline && (
            <div className={`task-deadline ${isOverdue ? 'overdue' : ''}`}>
              {task.deadline} {isOverdue && '(OVERDUE)'}
            </div>
          )}
          
          <div className="task-progress">
            <div className="progress-label">PROGRESS: {task.progress}%</div>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${task.progress}%` }}
              ></div>
            </div>
          </div>
          
          <div className="task-controls">
            <input
              type="range"
              min="0"
              max="100"
              value={task.progress}
              onChange={(e) => onProgressChange(task.id, parseInt(e.target.value))}
              className="progress-slider"
            />
            <button 
              className="engage-button"
              onClick={() => onEngageAsset(task.id)}
            >
              {task.progress >= 100 ? 'TRANSMIT LOG' : 'ENGAGE ASSET'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App 