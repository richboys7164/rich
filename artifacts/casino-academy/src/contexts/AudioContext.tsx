import { createContext, useContext, useRef, useState, useCallback } from "react";
import audioSrc from "@assets/Shane_McMahon_-_Here_Comes_The_Money_(Entrance_Theme)_1785591388538.mp3?url";

interface AudioContextValue {
  isPlaying: boolean;
  volume: number; // 0–10
  startMusic: () => void;
  togglePlay: () => void;
  volumeUp: () => void;
  volumeDown: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(5); // 1-10 scale

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(audioSrc);
      audioRef.current.loop = true;
      audioRef.current.volume = volume / 10;
    }
    return audioRef.current;
  }, [volume]);

  const startMusic = useCallback(() => {
    const audio = getAudio();
    audio.volume = volume / 10;
    audio.play().then(() => setIsPlaying(true)).catch(() => {});
  }, [getAudio, volume]);

  const togglePlay = useCallback(() => {
    const audio = getAudio();
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [getAudio]);

  const volumeUp = useCallback(() => {
    setVolume(prev => {
      const next = Math.min(10, prev + 1);
      if (audioRef.current) audioRef.current.volume = next / 10;
      return next;
    });
  }, []);

  const volumeDown = useCallback(() => {
    setVolume(prev => {
      const next = Math.max(0, prev - 1);
      if (audioRef.current) audioRef.current.volume = next / 10;
      return next;
    });
  }, []);

  return (
    <AudioCtx.Provider value={{ isPlaying, volume, startMusic, togglePlay, volumeUp, volumeDown }}>
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
