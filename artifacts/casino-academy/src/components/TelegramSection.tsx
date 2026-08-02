import { motion } from "framer-motion";

export default function TelegramSection() {
  return (
    <section id="telegram" className="py-32 relative bg-[#022c22] overflow-hidden">
      {/* Background Texture/Effects */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-gradient-to-b from-primary/20 to-transparent blur-3xl pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center border border-white/10 bg-black/20 backdrop-blur-sm rounded-3xl p-10 md:p-20 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-20 mx-auto rounded-full bg-[#2AABEE] flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(42,171,238,0.3)] group-hover:shadow-[0_0_50px_rgba(42,171,238,0.5)] transition-shadow duration-500"
          >
            {/* Telegram Icon Custom SVG */}
            <svg className="w-10 h-10 text-white ml-[-2px] mt-[2px]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.12.03-1.98 1.25-5.58 3.69-.52.36-1 .53-1.42.52-.47-.01-1.37-.26-2.03-.48-.81-.27-1.46-.42-1.4-.88.03-.24.36-.48 1-.74 3.91-1.7 6.52-2.82 7.84-3.37 3.73-1.56 4.51-1.83 5.01-1.84.11 0 .36.03.5.15.11.1.15.24.16.38-.01.07-.01.18-.03.37z" />
            </svg>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-white font-bold mb-6 leading-tight"
          >
            Join 10,000+ Members Getting the <span className="text-accent italic">Edge Every Day</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg md:text-xl mb-12 max-w-2xl mx-auto"
          >
            Live signals, daily strategy breakdowns, and a private community of serious players. The house plays as a team. So do we.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a 
              href="https://t.me/YourCasinoGroup" 
              target="_blank" 
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-[#022c22] bg-accent rounded-full overflow-hidden group hover:scale-105 transition-transform duration-300"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
              <span className="relative z-10 flex items-center gap-3">
                Join the Private Club 
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </span>
            </a>
            <p className="text-white/40 text-sm mt-6 uppercase tracking-widest">100% Free. Always will be.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
