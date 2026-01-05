// Helper functions untuk manage localStorage

const STORAGE_KEYS = {
  USER: 'garap-tugas-user',
  TASKS: 'garap-tugas-tasks'
}

// User Management
export const saveUser = (user) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
  }
}

export const getUser = () => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem(STORAGE_KEYS.USER)
    return user ? JSON.parse(user) : null
  }
  return null
}

export const removeUser = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEYS.USER)
  }
}

// Task Management
export const saveTasks = (tasks) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks))
  }
}

export const getTasks = () => {
  if (typeof window !== 'undefined') {
    const tasks = localStorage.getItem(STORAGE_KEYS.TASKS)
    return tasks ? JSON.parse(tasks) : []
  }
  return []
}

export const addTask = (task) => {
  const tasks = getTasks()
  const newTask = {
    id: Date.now().toString(),
    title: task.title,
    priority: task.priority || 'low',
    dueDate: task.dueDate || null,
    dueTime: task.dueTime || null,
    completed: false,
    createdAt: new Date().toISOString()
  }
  tasks.unshift(newTask) // Add to beginning
  saveTasks(tasks)
  return newTask
}

export const updateTask = (id, updates) => {
  const tasks = getTasks()
  const index = tasks.findIndex(task => task.id === id)
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updates }
    saveTasks(tasks)
    return tasks[index]
  }
  return null
}

export const deleteTask = (id) => {
  const tasks = getTasks()
  const filtered = tasks.filter(task => task.id !== id)
  saveTasks(filtered)
  return filtered
}

export const toggleTaskComplete = (id) => {
  const tasks = getTasks()
  const task = tasks.find(task => task.id === id)
  if (task) {
    task.completed = !task.completed
    saveTasks(tasks)
    return task
  }
  return null
}
