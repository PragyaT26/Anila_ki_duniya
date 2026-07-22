import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Stars({ count, showChange = false }) {
  const [prevCount, setPrevCount] = useState(count);
  const [change, setChange] = useState(0);

  useEffect(() => {
    if (count !== prevCount) {
      setChange(count - prevCount);
      setPrevCount(count);
      const timer = setTimeout(() => setChange(0), 1500);
      return () => clearTimeout(timer);
    }
  }, [count, prevCount]);

  return (
    <div className="stars-container">
      <motion.div
        key={count}
        initial={{ scale: 1.3 }}
        animate={{ scale: 1 }}
        className="stars-display"
      >
        <Star className="star-icon" fill="#facc15" color="#f59e0b" size={20} />
        <span className="stars-count">{count}</span>
      </motion.div>

      <AnimatePresence>
        {showChange && change > 0 && (
          <motion.span
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -20 }}
            exit={{ opacity: 0 }}
            className="stars-change"
          >
            +{change}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
