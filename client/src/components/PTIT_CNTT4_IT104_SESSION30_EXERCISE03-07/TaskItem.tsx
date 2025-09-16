import React from "react";
import type { Task } from "./Bai03_07";

export default function TaskItem({
    task,
    onToggle,
    onEdit,
    onDelete,
}: {
    task: Task;
    onToggle: () => void;
    onEdit: (newTitle: string) => void;
    onDelete: () => void;
}) {
    const handleEdit = () => {
        const newTitle = prompt("Nhập tên công việc mới:", task.title);
        if (newTitle) onEdit(newTitle);
    };

    return (
        <div className="flex items-center justify-between border p-2 rounded-lg">
            <div className="flex items-center gap-2">
                <input type="checkbox" checked={task.completed} onChange={onToggle} />
                <span className={task.completed ? "line-through text-gray-400" : ""}>
                    {task.title}
                </span>
            </div>
            <div className="flex gap-2">
                <button className="text-yellow-500" onClick={handleEdit}>✏️</button>
                <button className="text-red-500" onClick={onDelete}>🗑</button>
            </div>
        </div>
    );
}
