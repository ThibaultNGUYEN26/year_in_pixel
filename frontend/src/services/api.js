const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

export const register = async (username, email, password) => {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password })
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.error || 'Registration failed')
  }

  return data
}

export const login = async (username, password) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.error || 'Login failed')
  }

  return data
}

export const getPlankRecords = async (token) => {
  const response = await fetch(`${API_URL}/plank/records`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.error || 'Failed to fetch records')
  }

  return data.records
}

export const togglePlankDay = async (token, dayOfYear, year) => {
  const response = await fetch(`${API_URL}/plank/toggle`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ dayOfYear, year })
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.error || 'Failed to toggle day')
  }

  return data
}
