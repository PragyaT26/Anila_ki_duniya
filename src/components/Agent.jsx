import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { speak } from '../utils/voice';

export default function Agent({ message, autoSpeak = true }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < message.length) {
        setDisplayedText(message.slice(0, i + 1));
        i++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 30);

    if (autoSpeak) {
      // Small delay so typewriter starts first
      setTimeout(() => speak(message), 200);
    }

    return () => clearInterval(interval);
  }, [message, autoSpeak]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="agent-card"
    >
      <div className="agent-avatar-container">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="agent-avatar"
        >
          🌸
        </motion.div>
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="agent-glow"
        />
      </div>

      <div className="agent-info">
        <h3 className="agent-name">Gudiya</h3>
        <span className="agent-badge">AI Companion ✨</span>
      </div>

      <div className="agent-bubble">
        <p className="agent-message">
          {displayedText}
          {isTyping && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="typing-cursor"
            >
              |
            </motion.span>
          )}
        </p>
      </div>
    </motion.div>
  );
}
