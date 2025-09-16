import React from "react";
type Props = {
    onClearCompleted: () => void;
    onClearAll: () => void;
};

export default function TaskActions({ onClearCompleted, onClearAll }: Props) {
    return (
        <div className="flex gap-3">
            <button
                className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2"
                onClick={onClearCompleted}
            >
                Xóa công việc hoàn thành
            </button>
            <button
                className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2"
                onClick={onClearAll}
            >
                Xóa tất cả công việc
            </button>
        </div>
    );
}
