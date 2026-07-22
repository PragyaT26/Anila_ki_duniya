import confetti from 'canvas-confetti';

export function fireConfetti() {
  // Burst from both sides
  const defaults = {
    spread: 60,
    ticks: 100,
    gravity: 0.8,
    decay: 0.94,
    startVelocity: 30,
    colors: ['#a855f7', '#ec4899', '#facc15', '#22c55e', '#3b82f6', '#f97316'],
  };

  confetti({
    ...defaults,
    particleCount: 40,
    origin: { x: 0.2, y: 0.7 },
    angle: 60,
  });

  confetti({
    ...defaults,
    particleCount: 40,
    origin: { x: 0.8, y: 0.7 },
    angle: 120,
  });

  // Center burst after small delay
  setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 60,
      origin: { x: 0.5, y: 0.5 },
      spread: 100,
    });
  }, 200);
}

export function fireStars() {
  const defaults = {
    spread: 360,
    ticks: 80,
    gravity: 0.2,
    decay: 0.95,
    startVelocity: 15,
    shapes: ['star'],
    colors: ['#facc15', '#f59e0b', '#fbbf24'],
  };

  confetti({
    ...defaults,
    particleCount: 30,
    scalar: 1.2,
    origin: { x: 0.5, y: 0.4 },
  });
}

export function fireSideConfetti() {
  const end = Date.now() + 500;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.6 },
      colors: ['#a855f7', '#ec4899', '#facc15'],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.6 },
      colors: ['#a855f7', '#ec4899', '#facc15'],
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();
}
