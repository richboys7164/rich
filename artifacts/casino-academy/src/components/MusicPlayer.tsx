import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { useAudio } from "@/contexts/AudioContext";

export default function MusicPlayer() {
  const { isPlaying, volume, togglePlay, volumeUp, volumeDown } = useAudio();
  const [expanded, setExpanded] = useState(false);

  const bars = [3, 5, 4, 7, 6, 5, 3, 6, 4, 5];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, x: 20 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
      data-testid="music-player"
    >
      {/* Expanded controls */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl px-4 py-3 flex flex-col gap-3"
            style={{
              background: "rgba(2,44,34,0.92)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(16,185,129,0.2)",
              boxShadow: "0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(217,119,6,0.1)",
            }}
          >
            {/* Song name */}
            <div className="text-center">
              <p
                className="text-xs uppercase tracking-widest font-medium"
                style={{ color: "#d97706" }}
              >
                Now Playing
              </p>
              <p
                className="text-xs mt-0.5 font-serif"
                style={{ color: "rgba(255,255,255,0.7)", maxWidth: 160, lineHeight: 1.4 }}
              >
                Here Comes The Money
              </p>
            </div>

            {/* Volume label */}
            <div className="flex items-center justify-between gap-3">
              <span
                className="text-[10px] uppercase tracking-widest"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                Volume
              </span>
              <span
                className="text-sm font-serif font-bold tabular-nums"
                style={{ color: volume === 0 ? "rgba(255,255,255,0.3)" : "#fbbf24" }}
                data-testid="volume-display"
              >
                {volume}/10
              </span>
            </div>

            {/* Volume bar */}
            <div
              className="w-full h-1.5 rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.1)" }}
            >
              <motion.div
                className="h-full rounded-full"
                animate={{ width: `${volume * 10}%` }}
                transition={{ duration: 0.15 }}
                style={{
                  background: "linear-gradient(90deg, #047857, #10b981, #d97706)",
                }}
              />
            </div>

            {/* Controls row */}
            <div className="flex items-center justify-between gap-2">
              {/* Volume Down */}
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={volumeDown}
                data-testid="button-volume-down"
                disabled={volume === 0}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors disabled:opacity-30"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#fff",
                }}
              >
                <Minus className="w-3.5 h-3.5" />
              </motion.button>

              {/* Play / Pause */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
                data-testid="button-play-pause"
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
                  boxShadow: isPlaying ? "0 0 20px rgba(217,119,6,0.5)" : "none",
                  color: "#fff",
                }}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-white" />
                ) : (
                  <Play className="w-4 h-4 fill-white" />
                )}
              </motion.button>

              {/* Volume Up */}
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={volumeUp}
                data-testid="button-volume-up"
                disabled={volume === 10}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors disabled:opacity-30"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#fff",
                }}
              >
                <Plus className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main floating button */}
      <motion.button
        onClick={() => setExpanded((e) => !e)}
        data-testid="button-music-toggle"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full flex items-center justify-center relative overflow-hidden"
        style={{
          background: expanded
            ? "linear-gradient(135deg, #d97706 0%, #b45309 100%)"
            : "rgba(2,44,34,0.92)",
          backdropFilter: "blur(20px)",
          border: `1px solid ${expanded ? "rgba(251,191,36,0.4)" : "rgba(16,185,129,0.25)"}`,
          boxShadow: isPlaying
            ? "0 0 24px rgba(217,119,6,0.4), 0 4px 16px rgba(0,0,0,0.4)"
            : "0 4px 16px rgba(0,0,0,0.4)",
          color: "#fff",
        }}
      >
        {/* Animated sound bars when playing */}
        {isPlaying && !expanded ? (
          <div className="flex items-end gap-[2px] h-5">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                className="w-[3px] rounded-full"
                style={{ background: "#d97706" }}
                animate={{ scaleY: [0.3, 1, 0.3] }}
                transition={{
                  repeat: Infinity,
                  duration: 0.6 + i * 0.07,
                  delay: i * 0.06,
                  ease: "easeInOut",
                }}
                initial={{ height: `${h * 2}px`, transformOrigin: "bottom" }}
              />
            ))}
          </div>
        ) : volume === 0 ? (
          <VolumeX className="w-5 h-5" />
        ) : (
          <Volume2 className="w-5 h-5" />
        )}
      </motion.button>
    </motion.div>
  );
}
