import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { generateFruitCount, getRandomItem, PRAISE_MESSAGES, ENCOURAGE_MESSAGES } from '../utils/gameData';
import { speak } from '../utils/voice';
import { fireConfetti } from '../utils/confetti';
import Agent from '../components/Agent';
import Button from '../components/Button';

export default function CountFruit({ level, onCorrect, onWrong, onComplete }) {
  const [question, setQuestion] = useState(null);
  const [message, setMessage] = useState('Fruits gino Anila! 🍎');
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const totalRounds = 5;

  const newQuestion = useCallback(() => {
    setQuestion(generateFruitCount(level));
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

    if (answer === question.count) {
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
        if (onComplete) onComplete(score + (answer === question.count ? 1 : 0), totalRounds);
      } else {
        setRound(r => r + 1);
        newQuestion();
        setMessage('Agla question! Dhyan se gino! 🧐');
      }
    }, 1800);
  }

  if (!question) return null;

  // Create fruit display array
  const fruits = Array(question.count).fill(question.fruit);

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
        <p className="fruit-question">Kitne {question.fruit} hain?</p>
        <div className="fruit-display">
          {fruits.map((f, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.08, type: 'spring' }}
              className="fruit-item"
            >
              {f}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <div className="game-options">
        {question.options.map((opt, i) => (
          <motion.div
            key={`${opt}-${i}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Button
              onClick={() => handleAnswer(opt)}
              variant={
                !answered
                  ? 'primary'
                  : opt === question.count
                  ? 'success'
                  : selectedAnswer === opt
                  ? 'danger'
                  : 'ghost'
              }
              disabled={answered}
              fullWidth
              size="lg"
            >
              <span className="option-text">{opt}</span>
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
