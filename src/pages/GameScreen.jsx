import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Home, RotateCcw } from 'lucide-react';
import Header from '../components/Header';
import Addition from '../games/Addition';
import FindEmoji from '../games/FindEmoji';
import Memory from '../games/Memory';
import CountFruit from '../games/CountFruit';
import Pattern from '../games/Pattern';
import { getData, updateStars, recordWin, updateBestScore, checkAchievements } from '../utils/storage';
import { speak } from '../utils/voice';
import { fireStars } from '../utils/confetti';
import { GAMES } from '../utils/gameData';

const GAME_COMPONENTS = {
  addition: Addition,
  findEmoji: FindEmoji,
  memory: Memory,
  countFruit: CountFruit,
  pattern: Pattern,
};

export default function GameScreen({ gameId, onBack }) {
  const [data, setData] = useState(getData());
  const [showSummary, setShowSummary] = useState(false);
  const [roundScore, setRoundScore] = useState({ correct: 0, total: 0 });
  const [earnedStars, setEarnedStars] = useState(0);
  const [newAchievements, setNewAchievements] = useState([]);
  const [gameKey, setGameKey] = useState(0);

  const GameComponent = GAME_COMPONENTS[gameId];
  const gameInfo = GAMES.find(g => g.id === gameId);

  function handleCorrect() {
    updateStars(10);
    setData(getData());
  }

  function handleWrong() {
    // No penalty, just encouragement
  }

  function handleComplete(correct, total) {
    const starsEarned = correct * 10;
    setRoundScore({ correct, total });
    setEarnedStars(starsEarned);

    // Record the win
    const updatedData = recordWin(gameId);
    updateBestScore(gameId, correct);

    // Check achievements
    const freshData = getData();
    const newAch = checkAchievements(freshData);
    setNewAchievements(newAch);
    setData(freshData);

    // Show summary
    setShowSummary(true);
    fireStars();

    if (correct >= total * 0.8) {
      speak('Anila ne kamaal kar diya! Superstar!');
    } else if (correct >= total * 0.5) {
      speak('Accha khela Anila! Aur practice karo!');
    } else {
      speak('Koi baat nahi Anila! Phir try karo!');
    }
  }

  function handlePlayAgain() {
    setShowSummary(false);
    setRoundScore({ correct: 0, total: 0 });
    setEarnedStars(0);
    setNewAchievements([]);
    setGameKey(k => k + 1);
  }

  return (
    <div className="game-screen">
      <Header
        title={gameInfo?.title || 'Game'}
        stars={data.stars}
        onBack={onBack}
      />

      <AnimatePresence mode="wait">
        {showSummary ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="game-summary"
          >
            <div className="summary-card">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 1 }}
                className="summary-emoji"
              >
                {roundScore.correct >= roundScore.total * 0.8 ? '🏆' : roundScore.correct >= roundScore.total * 0.5 ? '⭐' : '💪'}
              </motion.div>

              <h2 className="summary-title">
                {roundScore.correct >= roundScore.total * 0.8
                  ? 'Kamaal Anila! 🎉'
                  : roundScore.correct >= roundScore.total * 0.5
                  ? 'Accha khela! 👏'
                  : 'Keep trying! 💖'}
              </h2>

              <div className="summary-score">
                <span className="summary-correct">{roundScore.correct}</span>
                <span className="summary-separator">/</span>
                <span className="summary-total">{roundScore.total}</span>
              </div>

              <div className="summary-stars">
                <Star fill="#facc15" color="#f59e0b" size={24} />
                <span>+{earnedStars} Stars earned!</span>
              </div>

              {newAchievements.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="summary-achievements"
                >
                  <h3>🏅 New Achievements!</h3>
                  {newAchievements.map(id => (
                    <span key={id} className="summary-achievement-badge">
                      {id}
                    </span>
                  ))}
                </motion.div>
              )}

              <div className="summary-actions">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePlayAgain}
                  className="summary-btn summary-btn-play"
                >
                  <RotateCcw size={18} />
                  Play Again
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onBack}
                  className="summary-btn summary-btn-home"
                >
                  <Home size={18} />
                  Home
                </motion.button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`game-${gameKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="game-play-area"
          >
            {GameComponent && (
              <GameComponent
                level={data.level}
                onCorrect={handleCorrect}
                onWrong={handleWrong}
                onComplete={handleComplete}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
