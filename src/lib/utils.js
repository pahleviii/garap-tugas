// Helper functions untuk aplikasi

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

export const validatePassword = (password) => {
  return password.length >= 6
}

export const getPriorityColor = (priority) => {
  switch(priority) {
    case 'high':
      return 'bg-red-100 text-red-700'
    case 'medium':
      return 'bg-orange-100 text-orange-700'
    case 'low':
    default:
      return 'bg-gray-100 text-gray-600'
  }
}

export const getPriorityLabel = (priority) => {
  switch(priority) {
    case 'high':
      return 'High'
    case 'medium':
      return 'Medium'
    case 'low':
    default:
      return 'Low'
  }
}

export const formatDate = (dateString) => {
  const date = new Date(dateString)
  const options = { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric'
  }
  return date.toLocaleDateString('id-ID', options)
}

export const formatDateTime = (dateString, timeString) => {
  if (!dateString) return ''
  
  const date = new Date(dateString)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  let dateText = ''
  if (date.toDateString() === today.toDateString()) {
    dateText = 'today'
  } else if (date.toDateString() === tomorrow.toDateString()) {
    dateText = 'tomorrow'
  } else {
    dateText = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }
  
  if (timeString) {
    return `${dateText} at ${timeString}`
  }
  return dateText
}
