import { motion } from "framer-motion";
import { LineChart, Zap, ShieldCheck } from "lucide-react";

export default function StrategySection() {
  const steps = [
    {
      icon: LineChart,
      title: "Probability Breakdown",
      desc: "We don't teach luck. We teach math. Understand the exact house edge, variance, and expected value for every single bet you place."
    },
    {
      icon: Zap,
      title: "Timing & Triggers",
      desc: "Know exactly when to enter a table and when to walk away. Our timing protocols keep you disciplined when emotions run high."
    },
    {
      icon: ShieldCheck,
      title: "Bankroll Architecture",
      desc: "The secret of high rollers isn't how much they win, it's how they structure their capital to survive downswings and compound gains."
    }
  ];

  return (
    <section id="strategy" className="py-32 bg-card relative overflow-hidden border-y border-border">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 mb-6"
            >
              <span className="text-accent text-sm font-medium uppercase tracking-widest">The Edge</span>
              <div className="w-12 h-[1px] bg-accent"></div>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground font-bold mb-8 leading-tight"
            >
              Don't play the game. <br/>
              <span className="text-primary">Play the math.</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg mb-10 leading-relaxed"
            >
              The casino relies on your emotions, your fatigue, and your lack of mathematical discipline. Casino Mastery Academy strips away the noise and hands you the exact frameworks used by professional advantage players.
            </motion.p>
            
            <div className="space-y-8">
              {steps.map((step, idx) => (
                <motion.div 
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (idx * 0.1) }}
                  className="flex gap-4 group"
                >
                  <div className="shrink-0 w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors shadow-sm">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground mb-2 font-serif">{step.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="relative lg:h-[600px] flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 bg-primary rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* Complex purely decorative UI representing strategy/math */}
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-center text-primary-foreground/50 border-b border-primary-foreground/10 pb-4">
                  <span className="font-mono text-sm">SYSTEM.ANALYSIS_RUN</span>
                  <span className="font-mono text-sm">EV: +4.2%</span>
                </div>
                
                <div className="space-y-6">
                  {[45, 78, 32, 91, 60].map((width, i) => (
                    <div key={i} className="w-full bg-primary-foreground/10 h-2 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${width}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 + (i * 0.1) }}
                        className="h-full bg-accent"
                      />
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-primary-foreground/50 font-mono text-xs mb-1">RECOMMENDED ACTION</div>
                    <div className="text-accent font-serif text-3xl">HOLD / FOLD</div>
                  </div>
                  <div className="w-16 h-16 rounded-full border-4 border-accent border-r-transparent animate-spin-slow"></div>
                </div>
              </div>
            </motion.div>
            
            {/* Floating stats card */}
            <motion.div 
              initial={{ opacity: 0, y: 30, x: 30 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-8 -left-8 bg-background p-6 rounded-xl shadow-xl border border-border w-64"
            >
              <div className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Member Success Rate</div>
              <div className="text-4xl font-serif font-bold text-foreground mb-1">84.2%</div>
              <div className="text-xs text-primary flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                Verified against house edge
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
