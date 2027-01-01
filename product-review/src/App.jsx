import { useState } from 'react'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import ReviewList from './components/ReviewList'

function App() {
  const [user, setUser] = useState(null)
  const [authView, setAuthView] = useState('login')


  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    sessionStorage.removeItem('authToken')
    setUser(null)
    setAuthView('login')
  }

  if (user === null) {
    return (
      <div className="app">
        {authView === 'login' ? (
          <LoginForm 
          onLogin={handleLogin} 
          onSwitch={() => {
            console.log('Switching to Registers')
            setAuthView('register')
          }} />
        ) : (
          <RegisterForm 
          onRegister={handleLogin} 
          onSwitch={() => setAuthView('login')} />
        )}
      </div>
    )
  }
  return (
    <div className="app">
      <header>
        <h1>Product Reviews</h1>
        <span>{user.name}</span>
        <button onClick={handleLogout}>Logout</button>
      </header>
      <ReviewList />
    </div>
  )
}


export default App
