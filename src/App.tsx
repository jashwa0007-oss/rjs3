import { useState } from 'react'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

function App() {
  const [appState, setAppState] = useState<'landing' | 'login' | 'dashboard'>('landing')

  const handleEnterMarket = () => {
    setAppState('login')
  }

  const handleLoginSuccess = () => {
    setAppState('dashboard')
  }

  const handleLogout = () => {
    setAppState('landing')
  }

  return (
    <div className="bg-dark-900 min-h-screen">
      {appState === 'landing' && <Landing onEnter={handleEnterMarket} />}
      {appState === 'login' && <Login onLoginSuccess={handleLoginSuccess} />}
      {appState === 'dashboard' && <Dashboard onLogout={handleLogout} />}
    </div>
  )
}

export default App
