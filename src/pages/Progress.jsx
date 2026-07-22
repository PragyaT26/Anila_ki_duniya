import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Star, Trophy, Zap } from 'lucide-react';
import { getData } from '../utils/storage';
import { GAMES } from '../utils/gameData';

export default function Progress() {
  const [data, setData] = useState(getData());

  useEffect(() => {
    setData(getData());
  }, []);

  const totalGamesPlayed = Object.values(data.gamesPlayed).reduce((a, b) => a + b, 0);

  return (
    <div className="progress-page">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="progress-header"
      >
        <h2 className="progress-title">
          <TrendingUp size={24} />
          Anila Ka Progress
        </h2>
      </motion.div>

      {/* Overview Cards */}
      <div className="progress-overview">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          className="progress-card progress-card-stars"
        >
          <Star size={28} fill="#facc15" color="#f59e0b" />
          <span className="progress-card-value">{data.stars}</span>
          <span className="progress-card-label">Total Stars</span>
        </motion.div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="progress-card progress-card-level"
        >
          <Trophy size={28} color="#a855f7" />
          <span className="progress-card-value">Level {data.level}</span>
          <span className="progress-card-label">Current Level</span>
        </motion.div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
          className="progress-card progress-card-games"
        >
          <Zap size={28} color="#22c55e" />
          <span className="progress-card-value">{totalGamesPlayed}</span>
          <span className="progress-card-label">Games Played</span>
        </motion.div>
      </div>

      {/* Per-Game Progress */}
      <div className="progress-games">
        <h3 className="progress-subtitle">Game-wise Progress</h3>
        {GAMES.map((game, index) => {
          const played = data.gamesPlayed[game.id] || 0;
          const best = data.bestScores[game.id] || 0;
          const maxPlayed = Math.max(...Object.values(data.gamesPlayed), 1);
          const percentage = (played / maxPlayed) * 100;

          return (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="progress-game-item"
            >
              <div className="progress-game-header">
                <span className="progress-game-emoji">{game.emoji}</span>
                <span className="progress-game-name">{game.title}</span>
                <span className="progress-game-count">{played} games</span>
              </div>
              <div className="progress-bar-container">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                  className={`progress-bar-fill bg-gradient-to-r ${game.color}`}
                />
              </div>
              <span className="progress-game-best">Best: {best}/5 ⭐</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
