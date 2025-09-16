import React from "react";
import type { Task } from "./Bai01_08";

type Props = {
    tasks: Task[];
    onToggle: (id: number) => void;
    onEdit: (task: Task) => void;
};

export default function TaskList({ tasks, onToggle, onEdit }: Props) {
    return (
        <div className="flex flex-col gap-2 mb-4">
            {tasks.map((task) => (
                <div
                    key={task.id}
                    className="flex items-center justify-between border rounded-lg px-3 py-2"
                >
                    <label className="flex items-center gap-2 flex-1 cursor-pointer">
                        <input
                            type="checkbox"
                            className="accent-blue-500 w-5 h-5"
                            checked={task.completed}
                            onChange={() => onToggle(task.id)}
                        />
                        <span
                            className={`flex-1 ${task.completed ? "line-through text-gray-400" : ""
                                }`}
                        >
                            {task.title}
                        </span>
                    </label>

                    <button
                        className="text-blue-500 hover:underline text-sm"
                        onClick={() => onEdit(task)}
                    >
                        Sửa
                    </button>
                </div>
            ))}
        </div>
    );
}
