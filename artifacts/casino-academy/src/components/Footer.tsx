import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-6">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold text-xl">
                C
              </div>
              <span className="font-serif font-semibold text-lg tracking-wide text-foreground">
                Casino Mastery Academy
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              The private club for players who want to understand the game before they play it. Elite strategies, timing, and discipline.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-bold text-foreground mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><a href="#games" className="text-sm text-muted-foreground hover:text-accent transition-colors">Games Curriculum</a></li>
              <li><a href="#strategy" className="text-sm text-muted-foreground hover:text-accent transition-colors">Strategy Protocols</a></li>
              <li><a href="#platforms" className="text-sm text-muted-foreground hover:text-accent transition-colors">Approved Casinos</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif font-bold text-foreground mb-4">Community</h4>
            <ul className="space-y-3">
              <li><a href="https://t.me/YourCasinoGroup" className="text-sm text-muted-foreground hover:text-accent transition-colors">Telegram Group</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">VIP Access</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">Support</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Casino Mastery Academy. All rights reserved.
          </p>
          
          <div className="text-xs text-muted-foreground/70 max-w-2xl text-center md:text-right">
            <strong className="text-muted-foreground">18+ Only. Play Responsibly.</strong> Gambling involves risk. Our strategies are mathematical approaches, not guarantees of profit. Never wager more than you can afford to lose. If you or someone you know has a gambling problem, seek help.
          </div>
        </div>
      </div>
    </footer>
  );
}
