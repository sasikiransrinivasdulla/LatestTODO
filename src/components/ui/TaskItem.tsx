import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Task } from "@/lib/store";

interface TaskItemProps {
    task: Task;
    onToggle: () => void;
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={onToggle}
            className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300",
                task.completed
                    ? "bg-white/5 text-white/50 border border-white/5"
                    : "bg-white/10 hover:bg-white/15 hover:shadow-xl hover:shadow-white/5 text-white border border-white/10 shadow-lg"
            )}
        >
            <div
                className={cn(
                    "w-6 h-6 rounded-full border-2 flex flex-shrink-0 items-center justify-center transition-colors duration-300",
                    task.completed ? "bg-green-500 border-green-500" : "border-white/30"
                )}
            >
                <motion.div
                    initial={false}
                    animate={{ scale: task.completed ? 1 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    <Check className="w-4 h-4 text-black" />
                </motion.div>
            </div>

            <span className={cn(
                "text-[15px] leading-snug font-medium transition-all duration-300",
                task.completed && "line-through text-white/40"
            )}>
                {task.title}
            </span>
        </motion.button>
    );
}
