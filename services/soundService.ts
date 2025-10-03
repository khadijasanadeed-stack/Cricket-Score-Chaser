

const sounds = {
  batHit: new Audio('https://storage.googleapis.com/hificoder/assets/sounds/bat_hit.wav'),
  cheer: new Audio('https://storage.googleapis.com/hificoder/assets/sounds/cheer.wav'),
  wicket: new Audio('https://storage.googleapis.com/hificoder/assets/sounds/wood_splinter.wav'),
  dotBall: new Audio('https://storage.googleapis.com/hificoder/assets/sounds/bat_hit.wav'), // Using same as bat hit, but will have lower volume
  single: new Audio('https://storage.googleapis.com/hificoder/assets/sounds/thud.wav')
};

// Adjust volumes for a balanced audio experience
sounds.batHit.volume = 0.7;
sounds.cheer.volume = 0.5;
sounds.wicket.volume = 0.9;
sounds.dotBall.volume = 0.4;
sounds.single.volume = 0.6;

// Pre-load audio files to prevent delays during gameplay
Object.values(sounds).forEach(sound => sound.load());

export type SoundEffect = keyof typeof sounds;

export const playSound = (sound: SoundEffect) => {
  const audio = sounds[sound];
  if (audio) {
    // Play from the beginning, even if it's already playing
    audio.currentTime = 0;
    audio.play().catch(e => console.error(`Could not play sound: ${sound}`, e));
  }
};