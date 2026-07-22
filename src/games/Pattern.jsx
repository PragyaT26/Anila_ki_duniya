import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { generatePattern, getRandomItem, PRAISE_MESSAGES, ENCOURAGE_MESSAGES } from '../utils/gameData';
import { speak } from '../utils/voice';
import { fireConfetti } from '../utils/confetti';
import Agent from '../components/Agent';
import Button from '../components/Button';

export default function Pattern({ level, onCorrect, onWrong, onComplete }) {
  const [question, setQuestion] = useState(null);
  const [message, setMessage] = useState('Pattern complete karo Anila! 🔮');
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const totalRounds = 5;

  const newQuestion = useCallback(() => {
    setQuestion(generatePattern(level));
    setAnswered(false);
    setSelectedAnswer(null);
  }, [level]);

  useEffect(() => {
    newQuestion();
  }, [newQuestion]);

  function handleAnswer(answer) {
    if (answered) return;
    setAnswered(true);
    setSelectedAnswer(answer);

    if (answer === question.correct) {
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
        if (onComplete) onComplete(score + (answer === question.correct ? 1 : 0), totalRounds);
      } else {
        setRound(r => r + 1);
        newQuestion();
        setMessage('Next pattern! Dhyan se dekho! 🧩');
      }
    }, 1800);
  }

  if (!question) return null;

  return (
    <div className="game-container">
      <Agent message={message} autoSpeak={false} />

      <div className="game-progress-bar">
        <div className="game-progress-fill" style={{ width: `${(round / totalRounds) * 100}%` }} />
        <span className="game-progress-text">Round {round}/{totalRounds}</span>
      </div>

      <motion.div
        key={round}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="game-question-card"
      >
        <p className="pattern-label">Pattern complete karo:</p>
        <div className="pattern-display">
          {question.shown.map((item, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.15, type: 'spring' }}
              className="pattern-item"
            >
              {item}
            </motion.span>
          ))}
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ delay: question.shown.length * 0.15 }}
            className="pattern-item pattern-missing"
          >
            ❓
          </motion.span>
        </div>
      </motion.div>

      <div className="game-options pattern-options">
        {question.options.map((opt, i) => (
          <motion.div
            key={`${opt}-${i}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Button
              onClick={() => handleAnswer(opt)}
              variant={
                !answered
                  ? 'primary'
                  : opt === question.correct
                  ? 'success'
                  : selectedAnswer === opt
                  ? 'danger'
                  : 'ghost'
              }
              disabled={answered}
              size="lg"
              className="pattern-option-btn"
            >
              <span className="pattern-option-emoji">{opt}</span>
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
