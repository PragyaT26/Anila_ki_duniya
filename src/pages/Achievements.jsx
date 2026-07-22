import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { getData } from '../utils/storage';
import { ACHIEVEMENTS_LIST } from '../utils/gameData';

export default function Achievements() {
  const [data, setData] = useState(getData());

  useEffect(() => {
    setData(getData());
  }, []);

  const unlockedCount = data.achievements.length;

  return (
    <div className="achievements-page">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="achievements-header"
      >
        <Award size={28} className="achievements-icon" />
        <h2 className="achievements-title">Achievements</h2>
        <p className="achievements-count">
          {unlockedCount}/{ACHIEVEMENTS_LIST.length} unlocked
        </p>
      </motion.div>

      <div className="achievements-grid">
        {ACHIEVEMENTS_LIST.map((achievement, index) => {
          const isUnlocked = data.achievements.includes(achievement.id);

          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.08, type: 'spring' }}
              className={`achievement-card ${isUnlocked ? 'achievement-unlocked' : 'achievement-locked'}`}
            >
              <motion.div
                animate={isUnlocked ? { rotate: [0, 10, -10, 0] } : {}}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="achievement-emoji"
              >
                {isUnlocked ? achievement.emoji : '🔒'}
              </motion.div>
              <h3 className="achievement-name">{achievement.title}</h3>
              <p className="achievement-desc">{achievement.desc}</p>
              {isUnlocked && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="achievement-badge"
                >
                  ✅
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
