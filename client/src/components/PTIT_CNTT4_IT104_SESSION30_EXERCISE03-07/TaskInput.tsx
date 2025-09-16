import React, { useRef, useState } from "react";
import type { Task } from "./Bai03_07";

export default function TaskInput({
    tasks,
    setTasks,
}: {
    tasks: Task[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}) {
    const [newTask, setNewTask] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const handleAddTask = () => {
        const name = newTask.trim();
        if (!name) return alert("Tên công việc không được để trống");
        if (tasks.some((t) => t.title.toLowerCase() === name.toLowerCase()))
            return alert("Tên công việc đã tồn tại");

        const newTaskObj: Task = {
            id: Date.now(),
            title: name,
            completed: false,
        };

        setTasks([...tasks, newTaskObj]);
        setNewTask("");
        inputRef.current?.focus();
    };

    return (
        <div className="flex flex-col mb-4">
            <input
                ref={inputRef}
                className="border rounded-lg p-2 mb-2"
                placeholder="Nhập tên công việc"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
            />
            <button className="bg-blue-500 text-white py-2 rounded-lg" onClick={handleAddTask}>
                Thêm công việc
            </button>
        </div>
    );
}
