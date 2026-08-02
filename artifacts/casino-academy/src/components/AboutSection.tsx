import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="py-32 bg-card relative z-10 border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center text-primary-foreground font-serif font-bold text-2xl mb-8">
              C
            </div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-serif text-foreground font-medium mb-10 leading-snug"
          >
            "The casino is a math problem. <br className="hidden md:block"/>
            <span className="text-muted-foreground italic">Most people try to solve it with luck.</span>"
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-24 h-[1px] bg-border mx-auto mb-10"
          ></motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Casino Mastery Academy was built on a single premise: education should be the player's biggest advantage. We curate the best strategies, decode the algorithms, and provide the discipline frameworks necessary to play responsibly and intelligently.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
