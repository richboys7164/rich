import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Spade, Target, GripHorizontal, 
  Coins, Box, Dices, Layers, 
  Torus, Rocket, CircleDot, Flame
} from "lucide-react";

const GAMES = [
  { name: "Blackjack", icon: Spade, diff: "Medium", desc: "Basic strategy and card counting fundamentals." },
  { name: "Roulette", icon: Target, diff: "Low", desc: "Outside bets and wheel sector targeting." },
  { name: "Poker", icon: Layers, diff: "High", desc: "GTO, hand ranges, and positional play." },
  { name: "Baccarat", icon: Box, diff: "Medium", desc: "Pattern recognition and bankroll pacing." },
  { name: "Craps", icon: Dices, diff: "High", desc: "Odds bets and advantage shooter mechanics." },
  { name: "Slots", icon: GripHorizontal, diff: "Low", desc: "RTP analysis and volatility mapping." },
  { name: "Dice", icon: Box, diff: "Low", desc: "Martingale variations and stop-loss logic." },
  { name: "Coin Flip", icon: Coins, diff: "Low", desc: "Variance control and streak analysis." },
  { name: "Plinko", icon: CircleDot, diff: "Medium", desc: "Drop algorithms and risk level tuning." },
  { name: "Mines", icon: Flame, diff: "High", desc: "Safe zone probability and compounding." },
  { name: "Aviator", icon: Rocket, diff: "Medium", desc: "Crash multiplier timing and dual-betting." },
];

function GameCard({ game, index }: { game: typeof GAMES[0], index: number }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setRotateX(rotateX);
    setRotateY(rotateY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
      className="relative group cursor-pointer"
    >
      <motion.div
        animate={{ rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="h-full bg-card p-8 border border-card-border rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        <div className="flex justify-between items-start mb-6" style={{ transform: "translateZ(30px)" }}>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <game.icon className="w-6 h-6" />
          </div>
          <span className={`text-xs font-medium px-3 py-1 rounded-full uppercase tracking-wider ${
            game.diff === 'High' ? 'bg-destructive/10 text-destructive' :
            game.diff === 'Medium' ? 'bg-accent/10 text-accent' :
            'bg-primary/10 text-primary'
          }`}>
            {game.diff}
          </span>
        </div>
        
        <div style={{ transform: "translateZ(20px)" }}>
          <h3 className="font-serif text-2xl font-bold text-card-foreground mb-2">{game.name}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{game.desc}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function GamesSection() {
  return (
    <section id="games" className="py-32 bg-background relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <div className="w-8 h-[1px] bg-accent"></div>
            <span className="text-accent text-sm font-medium uppercase tracking-widest">The Curriculum</span>
            <div className="w-8 h-[1px] bg-accent"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-foreground font-bold mb-6"
          >
            Master Every Table
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            From card counting in Blackjack to RTP modeling in Aviator, we decode the math behind every game so you can play with an unfair advantage.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {GAMES.map((game, idx) => (
            <GameCard key={game.name} game={game} index={idx} />
          ))}
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: GAMES.length * 0.1 }}
            className="h-full bg-primary p-8 rounded-xl shadow-lg flex flex-col justify-center items-center text-center group cursor-pointer overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <Torus className="w-12 h-12 text-accent mb-4 group-hover:rotate-90 transition-transform duration-500" />
            <h3 className="font-serif text-xl font-bold text-primary-foreground mb-2 relative z-10">More Games Inside</h3>
            <p className="text-primary-foreground/70 text-sm relative z-10">Join the club to access the full library.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
