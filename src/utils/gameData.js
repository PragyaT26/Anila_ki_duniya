export const ACHIEVEMENTS_LIST = [
  { id: 'first_win', emoji: '🏆', title: 'Pehli Jeet!', desc: 'Pehla game jeeto' },
  { id: 'star_collector', emoji: '⭐', title: 'Star Collector', desc: '50 stars kamao' },
  { id: 'star_master', emoji: '🌟', title: 'Star Master', desc: '200 stars kamao' },
  { id: 'champion', emoji: '👑', title: 'Champion!', desc: '10 games jeeto' },
  { id: 'streak_3', emoji: '🔥', title: '3 Din Streak!', desc: '3 din lagatar khelo' },
  { id: 'streak_7', emoji: '💪', title: 'Super Streak!', desc: '7 din lagatar khelo' },
  { id: 'explorer', emoji: '🧭', title: 'Explorer', desc: 'Sabhi games khelo' },
  { id: 'math_pro', emoji: '🧮', title: 'Math Pro', desc: '10 addition games khelo' },
  { id: 'memory_master', emoji: '🧠', title: 'Memory Master', desc: '10 memory games khelo' },
];

export const GAMES = [
  {
    id: 'addition',
    title: 'Number Fun',
    emoji: '➕',
    desc: 'Numbers jodo!',
    color: 'from-purple-400 to-purple-600',
    bgColor: 'bg-purple-100',
  },
  {
    id: 'findEmoji',
    title: 'Find Different',
    emoji: '🔍',
    desc: 'Alag emoji dhundho!',
    color: 'from-pink-400 to-pink-600',
    bgColor: 'bg-pink-100',
  },
  {
    id: 'memory',
    title: 'Memory Cards',
    emoji: '🃏',
    desc: 'Cards yaad karo!',
    color: 'from-blue-400 to-blue-600',
    bgColor: 'bg-blue-100',
  },
  {
    id: 'countFruit',
    title: 'Count Fruits',
    emoji: '🍎',
    desc: 'Fruits gino!',
    color: 'from-green-400 to-green-600',
    bgColor: 'bg-green-100',
  },
  {
    id: 'pattern',
    title: 'Pattern Game',
    emoji: '🔮',
    desc: 'Pattern complete karo!',
    color: 'from-yellow-400 to-orange-500',
    bgColor: 'bg-yellow-100',
  },
];

export const PRAISE_MESSAGES = [
  'Waaah Anila! Bilkul sahi! 🎉',
  'Bahut accha Anila! ❤️',
  'Kya baat hai! Superstar! 🌟',
  'Anila toh genius hai! 🧠',
  'Shabash Anila! 👏',
  'Perfect answer! Maza aa gaya! 🎊',
  'Anila ki toh baat hi alag hai! 💫',
  'Outstanding Anila! Keep going! 🚀',
];

export const ENCOURAGE_MESSAGES = [
  'Koi baat nahi Anila, ek aur try karo! 💪',
  'Almost! Thoda aur socho! 🤔',
  'Dhyan se dekho Anila, tum kar sakti ho! ❤️',
  'Galti se seekhte hain! Phir try karo! 🌸',
  'Himmat mat haro! Tum best ho! 💖',
];

export const GREETING_MESSAGES = [
  'Namaste Anila! ❤️ Aaj kya khelenge?',
  'Welcome back Anila! 🌸 Ready to play?',
  'Anila! Gudiya tumhara intezaar kar rahi thi! 💫',
  'Hello Anila! Aaj bohot maza aayega! 🎉',
];

export function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateAddition(level) {
  const maxNum = level <= 2 ? 10 : level <= 4 ? 20 : 50;
  const a = Math.floor(Math.random() * maxNum) + 1;
  const b = Math.floor(Math.random() * maxNum) + 1;
  const correct = a + b;
  
  // Generate wrong answers
  const wrongAnswers = new Set();
  while (wrongAnswers.size < 2) {
    const offset = Math.floor(Math.random() * 5) + 1;
    const wrong = correct + (Math.random() > 0.5 ? offset : -offset);
    if (wrong !== correct && wrong > 0) {
      wrongAnswers.add(wrong);
    }
  }
  
  const options = [correct, ...wrongAnswers];
  // Shuffle
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  
  return { a, b, correct, options };
}

export function generateEmojiGrid(level) {
  const emojiPairs = [
    ['🐶', '🐱'], ['🍎', '🍊'], ['🌸', '🌺'], ['⭐', '🌟'],
    ['🎈', '🎀'], ['🦋', '🐛'], ['🐼', '🐨'], ['🌈', '🌙'],
    ['🍕', '🍔'], ['🎸', '🎹'], ['🚗', '🚕'], ['❤️', '💜'],
  ];
  
  const gridSize = level <= 2 ? 9 : level <= 4 ? 12 : 16;
  const pair = emojiPairs[Math.floor(Math.random() * emojiPairs.length)];
  const differentIndex = Math.floor(Math.random() * gridSize);
  
  const grid = [];
  for (let i = 0; i < gridSize; i++) {
    grid.push({
      emoji: i === differentIndex ? pair[1] : pair[0],
      isDifferent: i === differentIndex,
    });
  }
  
  return { grid, gridSize };
}

export function generateMemoryCards(level) {
  const allEmojis = ['🐶', '🐱', '🐼', '🦁', '🐸', '🐧', '🦋', '🐢', '🐙', '🦄', '🐰', '🐷'];
  const pairCount = level <= 2 ? 4 : level <= 4 ? 6 : 8;
  const selected = allEmojis.slice(0, pairCount);
  
  const cards = [];
  selected.forEach((emoji, idx) => {
    cards.push({ id: idx * 2, emoji, matched: false });
    cards.push({ id: idx * 2 + 1, emoji, matched: false });
  });
  
  // Shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  
  return cards;
}

export function generateFruitCount(level) {
  const fruits = ['🍎', '🍊', '🍌', '🍇', '🍓', '🍒', '🥝', '🍑', '🍍', '🥭'];
  const maxCount = level <= 2 ? 6 : level <= 4 ? 10 : 15;
  const fruit = fruits[Math.floor(Math.random() * fruits.length)];
  const count = Math.floor(Math.random() * maxCount) + 1;
  
  // Wrong answers
  const wrongAnswers = new Set();
  while (wrongAnswers.size < 2) {
    const offset = Math.floor(Math.random() * 3) + 1;
    const wrong = count + (Math.random() > 0.5 ? offset : -offset);
    if (wrong !== count && wrong > 0) {
      wrongAnswers.add(wrong);
    }
  }
  
  const options = [count, ...wrongAnswers];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  
  return { fruit, count, options };
}

export function generatePattern(level) {
  const patternSets = [
    ['🔴', '🔵'],
    ['⬛', '⬜'],
    ['🌙', '⭐'],
    ['🟢', '🟡'],
    ['🔶', '🔷'],
    ['🌸', '🌺'],
    ['❤️', '💙'],
    ['🐶', '🐱'],
  ];
  
  const set = patternSets[Math.floor(Math.random() * patternSets.length)];
  const patternLength = level <= 2 ? 5 : level <= 4 ? 6 : 7;
  
  // Generate repeating pattern
  const pattern = [];
  for (let i = 0; i < patternLength; i++) {
    if (level <= 2) {
      // Simple AB pattern
      pattern.push(set[i % 2]);
    } else if (level <= 4) {
      // ABB pattern
      pattern.push(set[i % 3 === 0 ? 0 : 1]);
    } else {
      // AABB pattern
      pattern.push(set[Math.floor(i / 2) % 2]);
    }
  }
  
  // The missing position is the last one
  const correct = pattern[pattern.length - 1];
  const shown = pattern.slice(0, -1);
  
  // Options
  const options = [...set];
  if (options.length < 3) {
    const extraSets = patternSets.filter(s => s !== set);
    options.push(extraSets[0][0]);
  }
  // Shuffle options
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  
  return { shown, correct, options };
}
