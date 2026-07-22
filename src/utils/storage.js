const STORAGE_KEY = 'anilaKiDuniya';

const DEFAULT_DATA = {
  stars: 0,
  level: 1,
  wins: 0,
  gamesPlayed: {
    addition: 0,
    findEmoji: 0,
    memory: 0,
    countFruit: 0,
    pattern: 0,
  },
  achievements: [],
  dailyStreak: 0,
  lastPlayed: null,
  bestScores: {
    addition: 0,
    findEmoji: 0,
    memory: 0,
    countFruit: 0,
    pattern: 0,
  },
};

export function getData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_DATA };
    return { ...DEFAULT_DATA, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_DATA };
  }
}

export function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function updateStars(amount) {
  const data = getData();
  data.stars += amount;
  saveData(data);
  return data.stars;
}

export function recordWin(gameName) {
  const data = getData();
  data.wins += 1;
  if (data.gamesPlayed[gameName] !== undefined) {
    data.gamesPlayed[gameName] += 1;
  }
  // Update daily streak
  const today = new Date().toDateString();
  if (data.lastPlayed !== today) {
    if (data.lastPlayed === new Date(Date.now() - 86400000).toDateString()) {
      data.dailyStreak += 1;
    } else if (data.lastPlayed !== today) {
      data.dailyStreak = 1;
    }
    data.lastPlayed = today;
  }
  // Check level up: every 5 wins
  data.level = Math.floor(data.wins / 5) + 1;
  saveData(data);
  return data;
}

export function updateBestScore(gameName, score) {
  const data = getData();
  if (data.bestScores[gameName] === undefined || score > data.bestScores[gameName]) {
    data.bestScores[gameName] = score;
    saveData(data);
  }
  return data;
}

export function unlockAchievement(id) {
  const data = getData();
  if (!data.achievements.includes(id)) {
    data.achievements.push(id);
    saveData(data);
    return true; // newly unlocked
  }
  return false; // already had it
}

export function checkAchievements(data) {
  const newAchievements = [];
  if (data.wins >= 1 && !data.achievements.includes('first_win')) {
    newAchievements.push('first_win');
  }
  if (data.stars >= 50 && !data.achievements.includes('star_collector')) {
    newAchievements.push('star_collector');
  }
  if (data.stars >= 200 && !data.achievements.includes('star_master')) {
    newAchievements.push('star_master');
  }
  if (data.wins >= 10 && !data.achievements.includes('champion')) {
    newAchievements.push('champion');
  }
  if (data.dailyStreak >= 3 && !data.achievements.includes('streak_3')) {
    newAchievements.push('streak_3');
  }
  if (data.dailyStreak >= 7 && !data.achievements.includes('streak_7')) {
    newAchievements.push('streak_7');
  }
  const allGamesPlayed = Object.values(data.gamesPlayed).every(v => v > 0);
  if (allGamesPlayed && !data.achievements.includes('explorer')) {
    newAchievements.push('explorer');
  }
  if (data.gamesPlayed.addition >= 10 && !data.achievements.includes('math_pro')) {
    newAchievements.push('math_pro');
  }
  if (data.gamesPlayed.memory >= 10 && !data.achievements.includes('memory_master')) {
    newAchievements.push('memory_master');
  }
  // Save new achievements
  if (newAchievements.length > 0) {
    newAchievements.forEach(a => {
      if (!data.achievements.includes(a)) {
        data.achievements.push(a);
      }
    });
    saveData(data);
  }
  return newAchievements;
}
