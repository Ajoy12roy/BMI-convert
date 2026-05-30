'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './MusicPlayer.module.css';

/**
 * Floating background music player (bottom-LEFT corner).
 *
 * Plays the user-supplied track at: public/audio/whisper.mp3
 */
export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [showVolume, setShowVolume] = useState(false);

  // Mount gate + restore saved volume
  useEffect(() => {
    setMounted(true);
    const savedVol = localStorage.getItem('bmi_music_vol');
    if (savedVol) setVolume(parseFloat(savedVol));
  }, []);

  // Keep <audio> element in sync with slider
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
    if (mounted) localStorage.setItem('bmi_music_vol', String(volume));
  }, [volume, mounted]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      fadeTo(audio, 0, 250, () => {
        audio.pause();
        audio.volume = volume;
      });
      setIsPlaying(false);
      return;
    }

    try {
      audio.volume = 0;
      await audio.play();
      fadeTo(audio, volume, 600);
      setIsPlaying(true);
    } catch (err) {
      console.warn('Could not play /audio/Avocado.mp3 —', err);
    }
  };

  // Helpers to keep the volume panel open reliably (no flicker when moving
  // between the button and the slider).
  const openVolume = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setShowVolume(true);
  };
  const scheduleHideVolume = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setShowVolume(false), 280);
  };

  if (!mounted) return null;

  return (
    <div className={styles.wrap}>
      <audio
        ref={audioRef}
        src="/audio/Avocado.mp3"
        loop
        preload="auto"
      />

      {/* Volume slider — slides up from the button */}
      <div
        className={`${styles.volumePanel} ${showVolume ? styles.volumeOpen : ''}`}
        onMouseEnter={openVolume}
        onMouseLeave={scheduleHideVolume}
      >
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className={styles.slider}
          aria-label="Volume"
        />
        <span className={styles.volLabel}>{Math.round(volume * 100)}%</span>
      </div>

      <button
        type="button"
        onClick={togglePlay}
        onMouseEnter={openVolume}
        onMouseLeave={scheduleHideVolume}
        className={`${styles.btn} ${isPlaying ? styles.btnPlaying : ''}`}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause music' : 'Play background music'}
      >
        {/* Equalizer bars when playing, music note when paused */}
        {isPlaying ? (
          <div className={styles.bars} aria-hidden="true">
            <span /><span /><span /><span />
          </div>
        ) : (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
}

/** Smoothly fade an audio element to a target volume. */
function fadeTo(
  audio: HTMLAudioElement,
  target: number,
  duration: number,
  done?: () => void
) {
  const start = audio.volume;
  const startTime = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - startTime) / duration);
    audio.volume = start + (target - start) * t;
    if (t < 1) requestAnimationFrame(step);
    else done?.();
  };
  requestAnimationFrame(step);
}
