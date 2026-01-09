import { useState, useEffect } from 'react'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import YearPixels from './components/YearPixels/YearPixels'

const App = () => {
  const [currentUser, setCurrentUser] = useState(null)
  const [showLogin, setShowLogin] = useState(true)

  // Check if user is already logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      setCurrentUser(savedUser)
    }
  }, [])

  const handleLogin = (username) => {
    setCurrentUser(username)
    localStorage.setItem('currentUser', username)
  }

  const handleRegister = (username) => {
    setCurrentUser(username)
    localStorage.setItem('currentUser', username)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    localStorage.removeItem('currentUser')
  }

  // If user is logged in, show the YearPixels component
  if (currentUser) {
    return <YearPixels username={currentUser} onLogout={handleLogout} />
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
