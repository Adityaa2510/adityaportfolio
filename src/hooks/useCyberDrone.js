import { useEffect, useRef } from 'react';

// Put your track at this path inside public/ — e.g. public/cyberpunk-ambient.mp3
const AUDIO_SRC = '/cyberpunk-ambient.mp3';
const VOLUME = 0.35; // 0–1, tweak to taste

export const useCyberDrone = (isPlaying) => {
  const audioRef = useRef(null);

  // Create the <audio> element once and keep reusing it across toggles,
  // so turning sound off/on doesn't restart the track from the beginning.
  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.volume = VOLUME;
    audio.preload = 'auto';
    audio.onerror = () => {
      console.warn(`[useCyberDrone] Couldn't load "${AUDIO_SRC}" — make sure the file exists in public/.`);
    };
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isPlaying) {
      audio.pause();
      return;
    }

    // Browsers block audio.play() unless it happens inside/near a genuine
    // user gesture. Try immediately, then retry on the next real click or
    // keypress in case the first attempt got blocked.
    const tryPlay = () => audio.play().catch((err) => {
      console.warn('[useCyberDrone] Playback blocked, will retry on next interaction:', err);
    });
    tryPlay();

    const retryOnce = () => {
      tryPlay();
      window.removeEventListener('click', retryOnce);
      window.removeEventListener('keydown', retryOnce);
    };
    window.addEventListener('click', retryOnce);
    window.addEventListener('keydown', retryOnce);

    return () => {
      window.removeEventListener('click', retryOnce);
      window.removeEventListener('keydown', retryOnce);
    };
  }, [isPlaying]);
};