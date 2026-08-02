import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import Home from '@/pages/home';
import { motion, AnimatePresence } from 'framer-motion';
import { AudioProvider } from '@/contexts/AudioContext';
import LoadingScreen from '@/components/LoadingScreen';
import MusicPlayer from '@/components/MusicPlayer';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppInner() {
  const [showSite, setShowSite] = useState(false);

  return (
    <>
      {/* Loading splash screen */}
      <AnimatePresence>
        {!showSite && (
          <LoadingScreen onEnter={() => setShowSite(true)} />
        )}
      </AnimatePresence>

      {/* Main site — fades in after loading */}
      <AnimatePresence>
        {showSite && (
          <motion.div
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
              <Router />
            </WouterRouter>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating music player — visible once site is shown */}
      <AnimatePresence>
        {showSite && <MusicPlayer />}
      </AnimatePresence>

      <Toaster />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AudioProvider>
          <AppInner />
        </AudioProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
