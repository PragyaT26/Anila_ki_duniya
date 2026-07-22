import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateAddition, getRandomItem, PRAISE_MESSAGES, ENCOURAGE_MESSAGES } from '../utils/gameData';
import { speak } from '../utils/voice';
import { fireConfetti } from '../utils/confetti';
import Agent from '../components/Agent';
import Button from '../components/Button';

export default function Addition({ level, onCorrect, onWrong, onComplete }) {
  const [question, setQuestion] = useState(null);
  const [message, setMessage] = useState('Anila, numbers jodo! ➕');
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const totalRounds = 5;

  const newQuestion = useCallback(() => {
    setQuestion(generateAddition(level));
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
        setMessage('Agla sawal! Ready? 🎯');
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
        key={`${question.a}-${question.b}`}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="game-question-card"
      >
        <div className="addition-display">
          <span className="addition-number">{question.a}</span>
          <span className="addition-operator">+</span>
          <span className="addition-number">{question.b}</span>
          <span className="addition-operator">=</span>
          <span className="addition-number">?</span>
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
                  : opt === question.correct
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
