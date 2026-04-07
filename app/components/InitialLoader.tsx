"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function InitialLoader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden";

    const duration = 1800; // 1.8 seconds max
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    // Initial delay for visual effect
    const delay = setTimeout(() => {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsLoading(false);
              document.body.style.overflow = "";
            }, 400); // Hold at 100% briefly
            return 100;
          }
          // Ease out progress artificially
          const remaining = 100 - prev;
          const randomInc = Math.random() * (remaining > 20 ? increment * 2 : increment * 0.5);
          return Math.min(100, prev + randomInc);
        });
      }, intervalTime);

      return () => clearInterval(interval);
    }, 200);

    return () => {
      clearTimeout(delay);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />

          {/* Noise overlay */}
          <div 
            className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none" 
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }} 
          />

          {/* Loading content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Core Box */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="w-16 h-16 border border-[var(--accent)]/30 rounded-none flex items-center justify-center mb-8"
            >
              <motion.div
                animate={{ scale: [1, 1.5, 1], rotate: -360 }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="w-3 h-3 bg-[var(--accent)] rounded-none"
              />
            </motion.div>

            {/* Percentage text */}
            <div className="text-5xl md:text-7xl font-black text-white tabular-nums tracking-tighter">
              {Math.floor(progress)}<span className="text-[var(--text-muted)] leading-none text-2xl">%</span>
            </div>
            
            {/* Loading text */}
            <div className="mt-6 text-[10px] font-bold tracking-[0.4em] uppercase text-[var(--accent)] animate-pulse">
              Initializing
            </div>
          </div>
          
          {/* Progress bar line */}
          <div className="absolute bottom-1/4 left-1/4 right-1/4 h-[1px] bg-white/10 overflow-hidden hidden md:block">
            <motion.div 
              style={{ width: `${progress}%` }}
              className="h-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
