import { initialTask } from "../mock/task";
import type { ColumnId } from "../types/task";
import Column from "./Column";

// 1. Cấu hình 4 cột của bảng Kanban
interface ColumnConfig {
    id: ColumnId;
    title: string;
    colorDot: string;
}

const COLUMNS: ColumnConfig[] = [
    {
        id: "backlog",
        title: "Cần làm gì (Backlog)",
        colorDot: "bg-slate-400",
    },
    {
        id: "in_progress",
        title: "Đang xử lý (In progress)",
        colorDot: "bg-amber-400",
    },
    {
        id: "ready_to_deploy",
        title: "Sẵn sàng deploy",
        colorDot: "bg-emerald-400",
    },
    {
        id: "returned_from_test",
        title: "Test trả về",
        colorDot: "bg-rose-400",
    },
]

// 2. Component Bảng Kanban chính
export default function KanbanBoard() {
    return (
        // Khung chứa toàn bộ bảng: flex ngang, cuộn ngang khi màn hình hẹp, đệm p-6
        <div className="flex-1 p-6 overflow-x-auto flex gap-6 items-start">
            {COLUMNS.map((col) => {
                // Lọc ra các task thuộc về cột hiện tại
                const columnTasks = initialTask.filter(
                    (task) => task.columnId === col.id
                )

                return (
                    <Column
                        key={col.id}
                        title={col.title}
                        colorDot={col.colorDot}
                        tasks={columnTasks}
                    />
                )
            })}
        </div>
    )
}


