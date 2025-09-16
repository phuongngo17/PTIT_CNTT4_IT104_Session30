import React, { useState } from "react";

type Props = { onAdd: (title: string) => void };

export default function TaskInput({ onAdd }: Props) {
    const [value, setValue] = useState("");

    const handleSubmit = () => {
        if (!value.trim()) return;
        onAdd(value);
        setValue("");
    };

    return (
        <div className="flex flex-col gap-2 mb-4">
            <input
                type="text"
                placeholder="Nhập tên công việc"
                className="border rounded-lg px-3 py-2 focus:outline-blue-500"
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
            <button
                className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg py-2"
                onClick={handleSubmit}
            >
                Thêm công việc
            </button>
        </div>
    );
}
