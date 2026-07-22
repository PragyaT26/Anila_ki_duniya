import { useState } from 'react'
import Home from './pages/Home'
import GameScreen from './pages/GameScreen'
import Progress from './pages/Progress'
import Achievements from './pages/Achievements'
import BottomNav from './components/BottomNav'
import './App.css'

function App() {
  const [screen, setScreen] = useState('home') // 'home' | 'game' | 'progress' | 'achievements'
  const [activeGameId, setActiveGameId] = useState(null)

  const handleSelectGame = (gameId) => {
    setActiveGameId(gameId)
    setScreen('game')
  }

  const handleBackToHome = () => {
    setActiveGameId(null)
    setScreen('home')
  }

  return (
    <div className="app">
      {screen === 'home' && <Home onSelectGame={handleSelectGame} />}
      {screen === 'game' && (
        <GameScreen gameId={activeGameId} onBack={handleBackToHome} />
      )}
      {screen === 'progress' && <Progress />}
      {screen === 'achievements' && <Achievements />}

      {screen !== 'game' && (
        <BottomNav active={screen} onNavigate={setScreen} />
      )}
    </div>
  )
}

export default App