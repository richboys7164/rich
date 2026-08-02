import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import { useAudio } from "@/contexts/AudioContext";
import videoSrc from "@assets/web_backgrounddddddddd_1785591393458.mp4?url";
import posterSrc from "@assets/cinematic-marina-hero.png?url";
import logoSrc from "@assets/789E4D82-75F0-4C49-9E02-E712E5D9A0E6_1785591386519.ico?url";

interface LoadingScreenProps {
  onEnter: () => void;
}

export default function LoadingScreen({ onEnter }: LoadingScreenProps) {
  const { startMusic } = useAudio();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.play().catch(() => {});
  }, []);

  const handleEnter = () => {
    setExiting(true);
    startMusic();
    setTimeout(onEnter, 900);
  };

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          data-testid="loading-screen"
        >
          {/* Background video */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            src={videoSrc}
            poster={posterSrc}
            muted
            autoPlay
            loop
            playsInline
            onCanPlay={() => setVideoReady(true)}
          />

          {/* Dark overlay with emerald gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(1,26,18,0.72) 0%, rgba(2,44,34,0.55) 50%, rgba(1,26,18,0.85) 100%)",
            }}
          />

          {/* Gold grid lines overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(217,119,6,1) 1px, transparent 1px), linear-gradient(90deg, rgba(217,119,6,1) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
              data-testid="loading-logo"
            >
              <div
                className="w-28 h-28 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #065f46 0%, #047857 50%, #022c22 100%)",
                  boxShadow: "0 0 60px rgba(16,185,129,0.35), 0 0 120px rgba(16,185,129,0.15), inset 0 2px 0 rgba(255,255,255,0.12)",
                  border: "2px solid rgba(16,185,129,0.35)",
                }}
              >
                <img
                  src={logoSrc}
                  alt="Casino Mastery Academy"
                  className="w-20 h-20 object-contain rounded-full"
                />
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl md:text-6xl text-white mb-3 drop-shadow-2xl"
              data-testid="loading-title"
            >
              Casino Mastery
              <span
                className="block italic"
                style={{
                  background: "linear-gradient(90deg, #d97706 0%, #fbbf24 60%, #f59e0b 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Academy
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm uppercase tracking-[0.3em] mb-14"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              The Private Club for Smart Players
            </motion.p>

            {/* Enter button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleEnter}
              data-testid="button-enter-site"
              className="group relative flex items-center gap-4 px-12 py-5 rounded-full font-medium text-lg overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
                color: "#fff",
                boxShadow: "0 8px 40px rgba(217,119,6,0.5), 0 0 0 1px rgba(251,191,36,0.2)",
              }}
            >
              {/* Shimmer */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.18) 50%, transparent 100%)",
                  transform: "skewX(-20deg)",
                }}
                animate={{ x: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
              />
              <Play className="w-5 h-5 fill-white" />
              <span className="relative z-10 tracking-wide">Enter the Academy</span>
            </motion.button>

            {/* Animated dots below */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="flex gap-2 mt-10"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#d97706" }}
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                  transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.25 }}
                />
              ))}
            </motion.div>
          </div>

          {/* Bottom corner note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-6 text-xs tracking-widest uppercase"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            Free Access · No Sign-up Required
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
