let speaking = false;
let cachedVoices = [];

// Preload voices as soon as they're available
function loadVoices() {
  cachedVoices = window.speechSynthesis.getVoices();
}
if (window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function speak(message) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = 'en-IN';
  utterance.rate = 0.9;
  utterance.pitch = 1.15;
  utterance.volume = 1;

  const voices = cachedVoices.length ? cachedVoices : window.speechSynthesis.getVoices();
  const indianEnglishVoice = voices.find(v => v.lang === 'en-IN');
  const anyEnglishVoice = voices.find(v => v.lang.startsWith('en'));
  utterance.voice = indianEnglishVoice || anyEnglishVoice || null;

  utterance.onstart = () => { speaking = true; };
  utterance.onend = () => { speaking = false; };
  utterance.onerror = () => { speaking = false; };

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
    speaking = false;
  }
}

export function isSpeaking() {
  return speaking;
}