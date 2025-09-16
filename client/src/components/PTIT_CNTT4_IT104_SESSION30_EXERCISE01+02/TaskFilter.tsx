import React from "react";

type Props = {
    filter: "all" | "completed" | "active";
    setFilter: (f: "all" | "completed" | "active") => void;
};

export default function TaskFilter({ filter, setFilter }: Props) {
    return (
        <div className="flex gap-2 bg-gray-50 rounded-lg p-2 mb-4 shadow">
            <button
                onClick={() => setFilter("all")}
                className={`flex-1 py-1 rounded-md ${filter === "all" ? "bg-blue-500 text-white" : "bg-white"
                    }`}
            >
                Tất cả
            </button>
            <button
                onClick={() => setFilter("completed")}
                className={`flex-1 py-1 rounded-md ${filter === "completed" ? "bg-blue-500 text-white" : "bg-white"
                    }`}
            >
                Hoàn thành
            </button>
            <button
                onClick={() => setFilter("active")}
                className={`flex-1 py-1 rounded-md ${filter === "active" ? "bg-blue-500 text-white" : "bg-white"
                    }`}
            >
                Đang thực hiện
            </button>
        </div>
    );
}
