import { motion } from 'framer-motion';
import { Home, Gamepad2, Trophy, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'achievements', label: 'Badges', icon: Trophy },
  { id: 'progress', label: 'Progress', icon: User },
];

export default function BottomNav({ active, onNavigate }) {
  return (
    <motion.nav
      initial={{ y: 60 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="bottom-nav"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;

        return (
          <motion.button
            key={item.id}
            whileTap={{ scale: 0.9 }}
            onClick={() => onNavigate(item.id)}
            className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
          >
            <div className="nav-icon-container">
              {isActive && (
                <motion.div
                  layoutId="navIndicator"
                  className="nav-indicator"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon size={22} className={isActive ? 'nav-icon-active' : 'nav-icon'} />
            </div>
            <span className={`nav-label ${isActive ? 'nav-label-active' : ''}`}>
              {item.label}
            </span>
          </motion.button>
        );
      })}
    </motion.nav>
  );
}
