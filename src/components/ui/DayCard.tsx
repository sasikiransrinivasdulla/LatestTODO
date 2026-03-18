import { motion } from "framer-motion";
import { usePlannerStore } from "@/lib/store";
import { TaskItem } from "./TaskItem";
import { ProgressBar } from "./ProgressBar";

interface DayCardProps {
    dateKey: string;
}

export function DayCard({ dateKey }: DayCardProps) {
    // Use a stable selector or simply pull out the state properties carefully
    const day = usePlannerStore((state) => state.days[dateKey]);
    const toggleTask = usePlannerStore((state) => state.toggleTask);

    if (!day) return null;

    const totalTasks = day.tasks.length;
    const completedTasks = day.tasks.filter((t) => t.completed).length;
    const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[2rem] p-6 shadow-2xl relative overflow-hidden"
        >
            {/* Decorative gradient orb */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full blur-[3rem] pointer-events-none" />

            <div className="flex justify-between items-end mb-8 relative z-10">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight text-white mb-2">{day.date}</h2>
                    <div className="flex items-center gap-2 text-sm text-white/60 font-medium tracking-wide">
                        <span>{completedTasks} of {totalTasks} tasks</span>
                        <span>•</span>
                        <span>{progress}% complete</span>
                    </div>
                </div>
                <div className="w-16 h-16 flex items-center justify-center">
                    {progress === 100 && (
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", bounce: 0.5 }}
                            className="text-4xl"
                        >
                            🏆
                        </motion.div>
                    )}
                </div>
            </div>

            <ProgressBar
                progress={progress}
                className="mb-8"
                color={progress === 100 ? "bg-green-400" : "bg-gradient-to-r from-white to-white/70"}
            />

            <div className="flex flex-col gap-3 relative z-10">
                {day.tasks.map((task) => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onToggle={() => toggleTask(dateKey, task.id)}
                    />
                ))}
            </div>
        </motion.div>
    );
}
