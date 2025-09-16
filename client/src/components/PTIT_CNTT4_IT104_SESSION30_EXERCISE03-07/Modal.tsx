import React from "react";

export default function Modal({
    title,
    children,
    onCancel,
    onConfirm,
}: {
    title: string;
    children?: React.ReactNode;
    onCancel?: () => void;
    onConfirm: () => void;
}) {
    return (
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white rounded-xl p-6 shadow-lg w-80">
                <h2 className="text-lg font-bold mb-4">{title}</h2>
                <div>{children}</div>
                <div className="flex justify-end gap-3 mt-4">
                    {onCancel && (
                        <button className="px-4 py-2 rounded-lg border" onClick={onCancel}>
                            Hủy
                        </button>
                    )}
                    <button className="px-4 py-2 bg-red-500 text-white rounded-lg" onClick={onConfirm}>
                        Xác nhận
                    </button>
                </div>
            </div>
        </div>
    );
}
