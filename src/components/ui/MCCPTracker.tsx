import { motion } from "framer-motion";
import { usePlannerStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface MCCPTrackerProps {
    dateKey: string;
}

export function MCCPTracker({ dateKey }: MCCPTrackerProps) {
    const day = usePlannerStore((state) => state.days[dateKey]);
    const updateProgress = usePlannerStore((state) => state.updateMccpProgress);

    if (!day) return null;

    const radius = 34;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (day.mccpProgress / 100) * circumference;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="backdrop-blur-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-3xl p-5 flex flex-col sm:flex-row items-center justify-between shadow-lg gap-6 relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-150%] animate-[shimmer_2s_infinite]" />

            <div className="text-center sm:text-left z-10">
                <h3 className="text-lg font-semibold text-white mb-1">MCCP Global Task</h3>
                <p className="text-sm text-indigo-200/70">Daily 25% Completion Goal</p>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-center gap-6 z-10">
                <div className="flex flex-wrap gap-2 justify-center">
                    {[0, 25, 50, 75, 100].map((step) => (
                        <button
                            key={step}
                            onClick={() => updateProgress(dateKey, step)}
                            className={cn(
                                "w-12 h-10 rounded-xl flex items-center justify-center text-sm font-semibold transition-all duration-300",
                                day.mccpProgress >= step
                                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 scale-105"
                                    : "bg-white/5 text-white/40 hover:bg-white/10"
                            )}
                        >
                            {step}%
                        </button>
                    ))}
                </div>

                <div className="relative w-[80px] h-[80px] flex items-center justify-center shrink-0">
                    <svg className="w-full h-full -rotate-90 transform drop-shadow-lg" viewBox="0 0 100 100">
                        <circle
                            className="text-white/5 stroke-current"
                            strokeWidth="8"
                            cx="50"
                            cy="50"
                            r={radius}
                            fill="transparent"
                        />
                        <motion.circle
                            className="text-indigo-400 stroke-current"
                            strokeWidth="8"
                            strokeLinecap="round"
                            cx="50"
                            cy="50"
                            r={radius}
                            fill="transparent"
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ strokeDashoffset }}
                            transition={{ duration: 1, type: "spring", bounce: 0 }}
                            style={{ strokeDasharray: circumference }}
                        />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                        <span className="text-lg font-bold text-white">{day.mccpProgress}%</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
