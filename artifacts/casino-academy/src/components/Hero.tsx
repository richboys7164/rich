import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import videoSrc from "@assets/web_backgrounddddddddd_1785591393458.mp4?url";
import posterSrc from "@assets/cinematic-marina-hero.png?url";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    video.play().catch(() => {});
  }, []);

  return (
    <div
      data-testid="hero-section"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Full-bleed cinematic background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src={videoSrc}
        poster={posterSrc}
        muted
        autoPlay
        loop
        playsInline
        aria-hidden
      />

      {/* Keep upper frame readable for nav / headline / CTAs */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(1,26,18,0.72) 0%, rgba(1,26,18,0.45) 28%, rgba(2,44,34,0.35) 55%, rgba(1,26,18,0.78) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(16,185,129,0.14) 0%, transparent 65%), radial-gradient(ellipse 40% 30% at 85% 80%, rgba(217,119,6,0.12) 0%, transparent 60%)",
        }}
      />

      {/* Soft rising gold dust — subtle motion without cluttering the hero */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            bottom: "8%",
            left: `${10 + i * 10}%`,
            width: 3,
            height: 3,
            borderRadius: "50%",
            background:
              i % 2 === 0
                ? "radial-gradient(circle, #fbbf24, #d97706)"
                : "radial-gradient(circle, #10b981, #047857)",
          }}
          animate={{
            y: [0, -140, -260],
            opacity: [0, 0.65, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 5 + (i % 3),
            delay: i * 0.55,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center text-center max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full mb-8"
          style={{
            border: "1px solid rgba(217,119,6,0.35)",
            background: "rgba(0,0,0,0.3)",
            backdropFilter: "blur(12px)",
          }}
          data-testid="hero-badge"
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#d97706" }} />
          <span className="text-sm font-medium uppercase tracking-widest" style={{ color: "#d97706" }}>
            The Private Club for Smart Players
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif text-white max-w-5xl leading-[1.08] mb-6 drop-shadow-2xl"
          data-testid="hero-headline"
        >
          Master the Casino.
          <br />
          <span
            className="italic"
            style={{
              background: "linear-gradient(90deg, #d97706 0%, #fbbf24 50%, #f59e0b 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Command the Odds.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl max-w-2xl mb-12 font-light"
          style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.7 }}
          data-testid="hero-subheadline"
        >
          Stop playing their game. Learn elite casino strategy, probability breakdowns, and timing
          protocols to walk away ahead.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a
            href="#games"
            data-testid="cta-start-learning"
            className="group relative px-9 py-4 font-medium text-lg rounded-full overflow-hidden transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
              color: "#fff",
              boxShadow: "0 8px 32px rgba(217,119,6,0.4)",
            }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)" }}
            />
            <span className="relative z-10">Start Learning Free</span>
          </a>
          <a
            href="#telegram"
            data-testid="cta-join-telegram"
            className="px-9 py-4 font-medium text-lg rounded-full border transition-all duration-300 hover:scale-105"
            style={{
              borderColor: "rgba(255,255,255,0.25)",
              color: "#fff",
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(217,119,6,0.6)";
              (e.currentTarget as HTMLElement).style.background = "rgba(217,119,6,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.25)";
              (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
            }}
          >
            Join Telegram
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: "rgba(255,255,255,0.35)" }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-12 overflow-hidden relative" style={{ background: "rgba(255,255,255,0.1)" }}>
          <motion.div
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2"
            style={{ background: "#d97706" }}
          />
        </div>
      </motion.div>
    </div>
  );
}
