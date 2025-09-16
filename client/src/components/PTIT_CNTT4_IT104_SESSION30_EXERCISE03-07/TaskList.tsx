import React from "react";
import type { Task } from "./Bai03_07";
import TaskItem from "./Taskitem";

export default function TaskList({
    tasks,
    filter,
    setTasks,
    setTaskToDelete,
    setIsModalOpen,
    setAllCompletedModal,
}: {
    tasks: Task[];
    filter: "all" | "completed" | "active";
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
    setTaskToDelete: (id: number) => void;
    setIsModalOpen: (v: boolean) => void;
    setAllCompletedModal: (v: boolean) => void;
}) {
    const filteredTasks = tasks.filter((t) => {
        if (filter === "completed") return t.completed;
        if (filter === "active") return !t.completed;
        return true;
    });

    const handleToggle = (id: number) => {
        const updatedTasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
        setTasks(updatedTasks);

        // Kiểm tra nếu tất cả completed
        const allCompleted = updatedTasks.every((t) => t.completed);
        if (allCompleted && updatedTasks.length > 0) {
            setAllCompletedModal(true);
            setTimeout(() => setAllCompletedModal(false), 2000);
        }
    };

    return (
        <div className="max-h-48 overflow-y-auto space-y-2">
            {filteredTasks.map((t) => (
                <TaskItem
                    key={t.id}
                    task={t}
                    onToggle={() => handleToggle(t.id)}
                    onEdit={(newTitle) =>
                        setTasks(tasks.map((tk) => (tk.id === t.id ? { ...tk, title: newTitle } : tk)))
                    }
                    onDelete={() => {
                        setTaskToDelete(t.id);
                        setIsModalOpen(true);
                    }}
                />
            ))}
        </div>
    );
}
