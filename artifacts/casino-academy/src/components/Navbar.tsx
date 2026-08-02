import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import logoSrc from "@assets/789E4D82-75F0-4C49-9E02-E712E5D9A0E6_1785591386519.ico?url";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? "border-border shadow-sm py-4"
          : "bg-transparent border-transparent py-6"
      }`}
      style={isScrolled ? { background: "rgba(2,44,34,0.88)", backdropFilter: "blur(16px)" } : {}}
      data-testid="navbar"
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo + Brand */}
        <Link href="/" className="flex items-center gap-3 group" data-testid="link-home">
          <div
            className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #065f46 0%, #047857 100%)",
              boxShadow: "0 0 16px rgba(16,185,129,0.3)",
              border: "1.5px solid rgba(16,185,129,0.3)",
            }}
          >
            <img
              src={logoSrc}
              alt="Casino Mastery Academy"
              className="w-7 h-7 object-contain"
            />
          </div>
          <span
            className="font-serif font-semibold text-lg tracking-wide transition-colors"
            style={{ color: isScrolled ? "#faf9f7" : "#fff" }}
          >
            Casino Mastery <span style={{ color: "#d97706" }}>Academy</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {["Games", "Strategy", "Platforms"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              data-testid={`link-nav-${label.toLowerCase()}`}
              className="text-sm uppercase tracking-widest font-medium transition-colors hover:text-accent"
              style={{ color: isScrolled ? "rgba(250,249,247,0.7)" : "rgba(255,255,255,0.75)" }}
            >
              {label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#telegram"
          data-testid="button-join-club"
          className="group relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden rounded-full font-medium text-sm transition-all"
          style={{
            background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
            color: "#fff",
            boxShadow: "0 4px 20px rgba(217,119,6,0.35)",
          }}
        >
          <span
            className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"
          />
          <span className="relative flex items-center gap-2">
            Join Club <ChevronRight className="w-4 h-4" />
          </span>
        </a>
      </div>
    </motion.nav>
  );
}
