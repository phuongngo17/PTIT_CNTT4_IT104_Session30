import React, { useState } from "react";
import type { Task } from "./Bai01_08";

type Props = {
    task: Task;
    onCancel: () => void;
    onUpdate: (newTitle: string) => void;
};

export default function EditModal({ task, onCancel, onUpdate }: Props) {
    const [value, setValue] = useState(task.title);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white p-6 rounded-lg w-80 shadow-lg">
                <h2 className="text-lg font-bold mb-4">Cập nhật công việc</h2>

                <input
                    className="border p-2 rounded-lg w-full mb-4"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />

                <div className="flex justify-end gap-3">
                    <button
                        className="px-4 py-2 rounded-lg border"
                        onClick={onCancel}
                    >
                        Hủy
                    </button>
                    <button
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg"
                        onClick={() => onUpdate(value)}
                    >
                        Cập nhật
                    </button>
                </div>
            </div>
        </div>
    );
}
