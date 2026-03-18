import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
    progress: number;
    className?: string;
    color?: string;
}

export function ProgressBar({ progress, className, color = "bg-white" }: ProgressBarProps) {
    return (
        <div className={cn("h-2 w-full bg-white/10 rounded-full overflow-hidden", className)}>
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={cn("h-full rounded-full relative overflow-hidden", color)}
            >
                <div className="absolute inset-0 bg-white/20 shimmer-effect w-[200%]" />
            </motion.div>
        </div>
    );
}
