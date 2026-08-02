import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const PLATFORMS = [
  {
    name: "Stake",
    logo: "S",
    desc: "The premier crypto casino. Unmatched VIP program, seamless withdrawals, and the highest limits in the industry.",
    link: "#"
  },
  {
    name: "Rainbet",
    logo: "R",
    desc: "Fast-growing platform with exceptional rakeback structures and highly favorable original games for advantage play.",
    link: "#"
  },
  {
    name: "BC.Game",
    logo: "B",
    desc: "Massive game variety, massive deposit bonuses, and a robust platform built for long-term compounding.",
    link: "#"
  }
];

export default function PlatformsSection() {
  return (
    <section id="platforms" className="py-32 bg-background relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <div className="w-8 h-[1px] bg-accent"></div>
            <span className="text-accent text-sm font-medium uppercase tracking-widest">Where We Play</span>
            <div className="w-8 h-[1px] bg-accent"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-foreground font-bold mb-6"
          >
            Approved Platforms
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            We only recommend platforms that respect math. No shady withdrawal limits, no rigged RTPs. Just fair odds and massive liquidity.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PLATFORMS.map((platform, idx) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col h-full"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-serif text-3xl font-bold mb-6 group-hover:scale-110 transition-transform duration-500 shadow-md">
                {platform.logo}
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-3">{platform.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-8">{platform.desc}</p>
              
              <a 
                href={platform.link}
                className="inline-flex items-center justify-between w-full px-6 py-3 bg-background border border-border text-foreground font-medium rounded-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all group/btn"
              >
                <span>Play Now</span>
                <ExternalLink className="w-4 h-4 opacity-50 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-all" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
