import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

export default function GameCard({ game, index, onClick, isLocked = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: isLocked ? 1 : 1.03, y: isLocked ? 0 : -4 }}
      whileTap={{ scale: isLocked ? 1 : 0.97 }}
      onClick={isLocked ? undefined : onClick}
      className={`game-card ${isLocked ? 'game-card-locked' : ''}`}
    >
      <div className={`game-card-gradient bg-gradient-to-br ${game.color}`} />
      
      <div className="game-card-content">
        <div className="game-card-emoji-container">
          <motion.span
            animate={isLocked ? {} : { rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            className="game-card-emoji"
          >
            {isLocked ? '🔒' : game.emoji}
          </motion.span>
        </div>
        
        <div className="game-card-text">
          <h3 className="game-card-title">{game.title}</h3>
          <p className="game-card-desc">{game.desc}</p>
        </div>

        {isLocked && (
          <div className="game-card-lock-overlay">
            <Lock size={20} />
            <span>Level up to unlock!</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
