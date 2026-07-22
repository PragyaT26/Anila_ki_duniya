import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Stars from './Stars';

export default function Header({ title, stars, onBack, showStars = true }) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="app-header"
    >
      <div className="header-left">
        {onBack && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="header-back-btn"
          >
            <ArrowLeft size={22} />
          </motion.button>
        )}
        <h1 className="header-title">{title}</h1>
      </div>

      {showStars && (
        <Stars count={stars} showChange={true} />
      )}
    </motion.header>
  );
}
