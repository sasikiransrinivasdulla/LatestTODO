import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Task {
    id: string;
    title: string;
    completed: boolean;
    category?: string;
}

export interface DayPlan {
    date: string; // 'March 19', 'March 20' etc
    tasks: Task[];
    mccpProgress: number; // 0 to 100 representing 25% daily task
}

export interface PlannerState {
    days: Record<string, DayPlan>;
    toggleTask: (date: string, taskId: string) => void;
    updateMccpProgress: (date: string, progress: number) => void;
}

const initialDays: Record<string, DayPlan> = {
    'March 19': {
        date: 'March 19',
        tasks: [
            { id: '19-1', title: 'Complete 70% of Internship Task', completed: false },
            { id: '19-2', title: 'Build strong understanding of the task', completed: false },
        ],
        mccpProgress: 0,
    },
    'March 20': {
        date: 'March 20',
        tasks: [
            { id: '20-1', title: 'Complete Internship Task fully', completed: false },
            { id: '20-2', title: 'Prepare for interview (2–3 hours)', completed: false },
        ],
        mccpProgress: 0,
    },
    'March 21': {
        date: 'March 21',
        tasks: [
            { id: '21-1', title: 'Complete CNS syllabus up to Unit 4 (theory + problems)', completed: false },
            { id: '21-2', title: 'Complete ML Unit 3 (problems + derivations)', completed: false },
            { id: '21-3', title: 'Submit Internship Task in the morning', completed: false },
        ],
        mccpProgress: 0,
    },
    'March 22': {
        date: 'March 22',
        tasks: [
            { id: '22-1', title: 'Complete ML Unit 4', completed: false },
            { id: '22-2', title: 'Start Unit 5 if possible', completed: false },
        ],
        mccpProgress: 0,
    },
};

export const usePlannerStore = create<PlannerState>()(
    persist(
        (set) => ({
            days: initialDays,
            toggleTask: (date, taskId) =>
                set((state) => {
                    const day = state.days[date];
                    if (!day) return state;

                    const newTasks = day.tasks.map((t) =>
                        t.id === taskId ? { ...t, completed: !t.completed } : t
                    );

                    return {
                        days: {
                            ...state.days,
                            [date]: { ...day, tasks: newTasks },
                        },
                    };
                }),
            updateMccpProgress: (date, progress) =>
                set((state) => {
                    const day = state.days[date];
                    if (!day) return state;
                    return {
                        days: {
                            ...state.days,
                            [date]: { ...day, mccpProgress: progress },
                        },
                    };
                }),
        }),
        {
            name: 'planner-storage',
        }
    )
);
