import { useState, useEffect } from 'react'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import YearPixels from './components/YearPixels/YearPixels'

const App = () => {
  const [currentUser, setCurrentUser] = useState(null)
  const [token, setToken] = useState(null)
  const [showLogin, setShowLogin] = useState(true)

  // Check if user is already logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser')
    const savedToken = localStorage.getItem('token')
    if (savedUser && savedToken) {
      setCurrentUser(savedUser)
      setToken(savedToken)
    }
  }, [])

  const handleLogin = (username, authToken) => {
    setCurrentUser(username)
    setToken(authToken)
    localStorage.setItem('currentUser', username)
    localStorage.setItem('token', authToken)
  }

  const handleRegister = (username, authToken) => {
    setCurrentUser(username)
    setToken(authToken)
    localStorage.setItem('currentUser', username)
    localStorage.setItem('token', authToken)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setToken(null)
    localStorage.removeItem('currentUser')
    localStorage.removeItem('token')
  }

  // If user is logged in, show the YearPixels component
  if (currentUser && token) {
    return <YearPixels username={currentUser} token={token} onLogout={handleLogout} />
  }

  // Otherwise show login or register
  if (showLogin) {
    return (
      <Login
        onLogin={handleLogin}
        onSwitchToRegister={() => setShowLogin(false)}
      />
    )
  }

  return (
    <Register
      onRegister={handleRegister}
      onSwitchToLogin={() => setShowLogin(true)}
    />
  )
}

export default App
