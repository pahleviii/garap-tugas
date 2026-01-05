'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ClipboardCheck, LogOut, Search } from 'lucide-react'
import { getUser, removeUser, getTasks, addTask, updateTask, deleteTask, toggleTaskComplete } from '@/lib/storage'
import TaskForm from '@/components/features/TaskForm'
import TaskItem from '@/components/features/TaskItem'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Load user and tasks on mount
  useEffect(() => {
    const currentUser = getUser()
    if (!currentUser) {
      router.push('/login')
      return
    }
    setUser(currentUser)
    setTasks(getTasks())
  }, [router])

  const handleLogout = () => {
    removeUser()
    router.push('/login')
  }

  const handleAddTask = (taskData) => {
    const newTask = addTask(taskData)
    setTasks([newTask, ...tasks])
  }

  const handleToggleComplete = (id) => {
    toggleTaskComplete(id)
    setTasks(getTasks())
  }

  const handleUpdateTask = (id, updates) => {
    updateTask(id, updates)
    setTasks(getTasks())
  }

  const handleDeleteTask = (id) => {
    deleteTask(id)
    setTasks(getTasks())
  }

  // Filter and search logic
  const filteredTasks = tasks
    .filter(task => {
      if (filter === 'active') return !task.completed
      if (filter === 'completed') return task.completed
      return true
    })
    .filter(task => 
      task.title.toLowerCase().includes(searchQuery.toLowerCase())
    )

  if (!user) return null

  const filters = [
    { value: 'all', label: 'Semua' },
    { value: 'active', label: 'Aktif' },
    { value: 'completed', label: 'Selesai' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <ClipboardCheck size={24} className="text-blue-600" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">Garap Tugas</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500">Product Designer</p>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Add Task Section */}
        <div className="mb-6">
          <TaskForm onAddTask={handleAddTask} />
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Filter Pills */}
            <div className="flex gap-2">
              {filters.map(f => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  className={`px-4 py-2 rounded-full font-medium text-sm transition ${
                    filter === f.value
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari tugas..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              />
            </div>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggleComplete}
                onDelete={handleDeleteTask}
                onUpdate={handleUpdateTask}
              />
            ))
          ) : (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-16 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <ClipboardCheck size={32} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {searchQuery ? 'Tidak ada tugas ditemukan' : 'Belum ada tugas'}
              </h3>
              <p className="text-gray-500 text-sm">
                {searchQuery ? 'Coba kata kunci lain' : 'Tambah tugas baru untuk memulai'}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
