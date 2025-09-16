import React, { useState } from "react";
import TaskInput from "./TaskInput";
import TaskFilter from "./TaskFilter";
import TaskList from "./TaskList";
import TaskActions from "./TaskActions";
import EditModal from "./EditModal";

export type Task = {
    id: number;
    title: string;
    completed: boolean;
};

export default function Bai01_08() {
    const [tasks, setTasks] = useState<Task[]>([
        { id: 1, title: "Quét nhà", completed: false },
        { id: 2, title: "Giặt quần áo", completed: true },
        { id: 3, title: "Nấu cơm", completed: false },
    ]);
    const [filter, setFilter] = useState<"all" | "completed" | "active">("all");

    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const addTask = (title: string) => {
        setTasks([...tasks, { id: Date.now(), title, completed: false }]);
    };

    const toggleTask = (id: number) => {
        setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
    };

    const startEditTask = (task: Task) => setEditingTask(task);

    const updateTask = async (newTitle: string) => {
        if (!editingTask) return;

        if (!newTitle.trim()) {
            alert("Tên công việc không được để trống");
            return;
        }
        if (tasks.some((t) => t.title.toLowerCase() === newTitle.toLowerCase() && t.id !== editingTask.id)) {
            alert("Tên công việc đã tồn tại");
            return;
        }

        await new Promise((resolve) => setTimeout(resolve, 500));

        setTasks(tasks.map((t) => (t.id === editingTask.id ? { ...t, title: newTitle } : t)));
        setEditingTask(null);
    };

    const clearCompleted = () => setTasks(tasks.filter((t) => !t.completed));
    const clearAll = () => setTasks([]);

    const filteredTasks =
        filter === "all"
            ? tasks
            : filter === "completed"
                ? tasks.filter((t) => t.completed)
                : tasks.filter((t) => !t.completed);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white rounded-xl shadow-lg p-6 w-[400px]">
                <h1 className="text-xl font-bold text-center mb-4">Quản lý công việc</h1>

                <TaskInput onAdd={addTask} />
                <TaskFilter filter={filter} setFilter={setFilter} />
                <TaskList tasks={filteredTasks} onToggle={toggleTask} onEdit={startEditTask} />
                <TaskActions onClearCompleted={clearCompleted} onClearAll={clearAll} />

                {editingTask && (
                    <EditModal
                        task={editingTask}
                        onCancel={() => setEditingTask(null)}
                        onUpdate={updateTask}
                    />
                )}
            </div>
        </div>
    );
}
