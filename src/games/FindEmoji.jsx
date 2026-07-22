import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { generateEmojiGrid, getRandomItem, PRAISE_MESSAGES, ENCOURAGE_MESSAGES } from '../utils/gameData';
import { speak } from '../utils/voice';
import { fireConfetti } from '../utils/confetti';
import Agent from '../components/Agent';

export default function FindEmoji({ level, onCorrect, onWrong, onComplete }) {
  const [grid, setGrid] = useState(null);
  const [message, setMessage] = useState('Alag emoji dhundho Anila! 🔍');
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const totalRounds = 5;

  const newGrid = useCallback(() => {
    setGrid(generateEmojiGrid(level));
    setAnswered(false);
  }, [level]);

  useEffect(() => {
    newGrid();
  }, [newGrid]);

  function handleTap(item, index) {
    if (answered) return;
    setAnswered(true);

    if (item.isDifferent) {
      const praise = getRandomItem(PRAISE_MESSAGES);
      setMessage(praise);
      speak(praise);
      fireConfetti();
      setScore(s => s + 1);
      if (onCorrect) onCorrect();
    } else {
      const encourage = getRandomItem(ENCOURAGE_MESSAGES);
      setMessage(encourage);
      speak(encourage);
      if (onWrong) onWrong();
    }

    setTimeout(() => {
      if (round >= totalRounds) {
        if (onComplete) onComplete(score + (item.isDifferent ? 1 : 0), totalRounds);
      } else {
        setRound(r => r + 1);
        newGrid();
        setMessage('Phir se dhundho! 👀');
      }
    }, 1500);
  }

  if (!grid) return null;

  const cols = grid.gridSize <= 9 ? 3 : grid.gridSize <= 12 ? 4 : 4;

  return (
    <div className="game-container">
      <Agent message={message} autoSpeak={false} />

      <div className="game-progress-bar">
        <div className="game-progress-fill" style={{ width: `${(round / totalRounds) * 100}%` }} />
        <span className="game-progress-text">Round {round}/{totalRounds}</span>
      </div>

      <motion.div
        key={round}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="emoji-grid"
        style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
      >
        {grid.grid.map((item, i) => (
          <motion.button
            key={i}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: i * 0.05, type: 'spring' }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleTap(item, i)}
            className={`emoji-cell ${
              answered && item.isDifferent ? 'emoji-cell-correct' : ''
            } ${answered && !item.isDifferent ? 'emoji-cell-dim' : ''}`}
          >
            <span className="emoji-cell-text">{item.emoji}</span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
