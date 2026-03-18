"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DayCard } from "@/components/ui/DayCard";
import { MCCPTracker } from "@/components/ui/MCCPTracker";
import { usePlannerStore } from "@/lib/store";
import confetti from "canvas-confetti";

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const days = usePlannerStore((state) => state.days);
  const [activeTab, setActiveTab] = useState<string>("March 19");

  // Handle Hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // Check for Confetti on 100% Complete
  useEffect(() => {
    if (!mounted) return;

    // Check if current active day is 100% complete
    const currentDay = days[activeTab];
    if (currentDay) {
      const isComplete = currentDay.tasks.every(t => t.completed) && currentDay.tasks.length > 0;
      if (isComplete) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#ffffff', '#4ade80', '#60a5fa', '#a855f7'],
          disableForReducedMotion: true
        });
      }
    }
  }, [days, activeTab, mounted]);

  if (!mounted) return null; // Wait for client hydration

  const dayKeys = Object.keys(days);

  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-white/30 overflow-x-hidden pt-8 pb-32 px-4 sm:px-8 relative selection:text-black">
      {/* Background Glass Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <header className="mb-12 flex flex-col items-center sm:items-start text-center sm:text-left gap-8">
          <div className="w-full flex flex-col sm:flex-row items-center sm:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-3"
              >
                Planner
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-white/40 text-lg font-medium tracking-wide"
              >
                Four days of relentless execution.
              </motion.p>
            </div>
            {/* The daily tracker widget floats near header */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full sm:w-auto"
            >
              <MCCPTracker dateKey={activeTab} />
            </motion.div>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto hide-scrollbar gap-3 mb-10 pb-2 touch-pan-x">
          {dayKeys.map((key) => {
            const isComplete = days[key].tasks.every(t => t.completed) && days[key].tasks.length > 0;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`flex-shrink-0 px-6 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 relative border ${activeTab === key
                    ? "text-black bg-white border-white shadow-xl shadow-white/10 scale-105"
                    : "text-white/60 border-white/5 hover:bg-white/5 hover:border-white/20 bg-transparent"
                  }`}
              >
                {key}
                {isComplete && <span className="ml-2 inline-block animate-pulse">✨</span>}
              </button>
            )
          })}
        </div>

        {/* Active Pane */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <DayCard dateKey={activeTab} />
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
