import React, { useState } from "react";
import TaskInput from "./TaskInput";
import TaskList from "./TaskList";
import Modal from "./Modal";

export type Task = {
    id: number;
    title: string;
    completed: boolean;
};

export default function App() {
    const [tasks, setTasks] = useState<Task[]>([
        { id: 1, title: "Học React Router", completed: false },
        { id: 2, title: "Ôn lại Tailwind", completed: true },
        { id: 3, title: "Làm bài tập về nhà", completed: false },
        { id: 4, title: "Xem lại bài cũ", completed: false },
        { id: 5, title: "Dọn dẹp bàn học", completed: true },
    ]);
    const [filter, setFilter] = useState<"all" | "completed" | "active">("all");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState<number | null>(null);
    const [allCompletedModal, setAllCompletedModal] = useState(false);

    // Modal xóa tất cả hoặc xóa công việc hoàn thành
    const [deleteMode, setDeleteMode] = useState<"all" | "completed" | null>(null);

    return (
        <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow relative">
            <h1 className="text-xl font-bold text-center mb-4">Quản lý công việc</h1>

            <TaskInput tasks={tasks} setTasks={setTasks} />

            <div className="flex gap-2 mb-4">
                {["all", "completed", "active"].map((f) => (
                    <button
                        key={f}
                        className={`px-3 py-1 rounded-lg border ${filter === f ? "bg-blue-500 text-white" : ""
                            }`}
                        onClick={() => setFilter(f as any)}
                    >
                        {f === "all" ? "Tất cả" : f === "completed" ? "Hoàn thành" : "Đang thực hiện"}
                    </button>
                ))}
            </div>

            <TaskList
                tasks={tasks}
                filter={filter}
                setTasks={setTasks}
                setTaskToDelete={setTaskToDelete}
                setIsModalOpen={setIsModalOpen}
                setAllCompletedModal={setAllCompletedModal}
            />

            <div className="flex justify-between mt-4">
                <button
                    className="px-3 py-1 bg-red-500 text-white rounded-lg"
                    onClick={() => setDeleteMode("all")}
                >
                    Xóa tất cả
                </button>
                <button
                    className="px-3 py-1 bg-orange-500 text-white rounded-lg"
                    onClick={() => setDeleteMode("completed")}
                >
                    Xóa công việc hoàn thành
                </button>
            </div>

            {isModalOpen && (
                <Modal
                    title="Xác nhận xóa"
                    onCancel={() => {
                        setIsModalOpen(false);
                        setTaskToDelete(null);
                    }}
                    onConfirm={() => {
                        if (taskToDelete !== null) {
                            setTasks(tasks.filter((t) => t.id !== taskToDelete));
                        }
                        setIsModalOpen(false);
                        setTaskToDelete(null);
                    }}
                >
                    Bạn có chắc muốn xóa công việc này không?
                </Modal>
            )}
            {deleteMode && (
                <Modal
                    title="Xác nhận xóa"
                    onCancel={() => setDeleteMode(null)}
                    onConfirm={() => {
                        if (deleteMode === "all") {
                            setTasks([]);
                        } else if (deleteMode === "completed") {
                            setTasks(tasks.filter((t) => !t.completed));
                        }
                        setDeleteMode(null);
                    }}
                >
                    {deleteMode === "all"
                        ? "Bạn có chắc muốn xóa tất cả công việc"
                        : "Bạn có chắc muốn xóa tất cả công việc đã hoàn thành"}
                </Modal>
            )}

            {allCompletedModal && (
                <Modal title="Hoàn thành" onConfirm={() => setAllCompletedModal(false)}>
                    Tất cả công việc đã hoàn thành
                </Modal>
            )}
        </div>
    );
}
