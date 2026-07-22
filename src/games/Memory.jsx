import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { generateMemoryCards, getRandomItem, PRAISE_MESSAGES } from '../utils/gameData';
import { speak } from '../utils/voice';
import { fireConfetti } from '../utils/confetti';
import Agent from '../components/Agent';

export default function Memory({ level, onCorrect, onComplete }) {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [message, setMessage] = useState('Cards match karo Anila! 🃏');
  const [moves, setMoves] = useState(0);
  const [canFlip, setCanFlip] = useState(true);

  useEffect(() => {
    setCards(generateMemoryCards(level));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  }, [level]);

  function handleFlip(index) {
    if (!canFlip) return;
    if (flipped.includes(index)) return;
    if (matched.includes(cards[index].emoji)) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      setCanFlip(false);

      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        // Match!
        const newMatched = [...matched, cards[first].emoji];
        setMatched(newMatched);
        setFlipped([]);
        setCanFlip(true);

        const praise = getRandomItem(PRAISE_MESSAGES);
        setMessage(praise);
        if (onCorrect) onCorrect();

        // Check if all matched
        const totalPairs = cards.length / 2;
        if (newMatched.length === totalPairs) {
          fireConfetti();
          speak('Anila ne saare cards match kar diye! Amazing!');
          setMessage('Saare cards match! Kamaal! 🎉');
          setTimeout(() => {
            if (onComplete) onComplete(totalPairs, totalPairs);
          }, 1500);
        }
      } else {
        // No match
        setTimeout(() => {
          setFlipped([]);
          setCanFlip(true);
          setMessage('Koi baat nahi, yaad rakho! 🤔');
        }, 800);
      }
    }
  }

  const cols = cards.length <= 8 ? 4 : cards.length <= 12 ? 4 : 4;

  return (
    <div className="game-container">
      <Agent message={message} autoSpeak={false} />

      <div className="memory-stats">
        <span className="memory-stat">Moves: {moves}</span>
        <span className="memory-stat">Matched: {matched.length}/{cards.length / 2}</span>
      </div>

      <div className="memory-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {cards.map((card, i) => {
          const isFlipped = flipped.includes(i) || matched.includes(card.emoji);
          const isMatched = matched.includes(card.emoji);

          return (
            <motion.button
              key={card.id}
              initial={{ scale: 0, rotateY: 180 }}
              animate={{ scale: 1, rotateY: isFlipped ? 0 : 180 }}
              transition={{ type: 'spring', stiffness: 300 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleFlip(i)}
              className={`memory-card ${isMatched ? 'memory-card-matched' : ''} ${isFlipped ? 'memory-card-flipped' : ''}`}
            >
              <span className="memory-card-face">
                {isFlipped ? card.emoji : '❓'}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
