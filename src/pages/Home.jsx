import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Agent from '../components/Agent';
import GameCard from '../components/GameCard';
import Stars from '../components/Stars';
import { GAMES, GREETING_MESSAGES, getRandomItem } from '../utils/gameData';
import { getData } from '../utils/storage';

export default function Home({ onSelectGame }) {
  const [data, setData] = useState(getData());
  const [greeting] = useState(() => getRandomItem(GREETING_MESSAGES));

  useEffect(() => {
    setData(getData());
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="home-hero"
      >
        <div className="home-hero-content">
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="home-title"
          >
            <Sparkles className="home-title-icon" size={28} />
            Anila Ki Duniya
          </motion.h1>

          <div className="home-stats">
            <div className="home-stat-card">
              <Stars count={data.stars} />
              <span className="home-stat-label">Stars</span>
            </div>
            <div className="home-stat-card">
              <span className="home-stat-value">Lv.{data.level}</span>
              <span className="home-stat-label">Level</span>
            </div>
            <div className="home-stat-card">
              <span className="home-stat-value">{data.wins}</span>
              <span className="home-stat-label">Wins</span>
            </div>
            <div className="home-stat-card">
              <span className="home-stat-value">🔥{data.dailyStreak}</span>
              <span className="home-stat-label">Streak</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Agent Greeting */}
      <div className="home-agent">
        <Agent message={greeting} />
      </div>

      {/* Games Grid */}
      <div className="home-section">
        <h2 className="home-section-title">🎮 Games</h2>
        <div className="games-grid">
          {GAMES.map((game, index) => (
            <GameCard
              key={game.id}
              game={game}
              index={index}
              onClick={() => onSelectGame(game.id)}
              isLocked={false}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
