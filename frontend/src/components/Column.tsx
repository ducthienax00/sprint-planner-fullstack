import type { Task } from "../types/task";
import TaskCard from "./TaskCard";


// 1. Định nghĩa Props mà 1 Cột cần nhận vào
interface ColumnProps {
    title: string;
    colorDot: string;
    tasks: Task[];
}

export default function Column({ title, colorDot, tasks }: ColumnProps) {
    // 2. Thuật toán tính % hoàn thành trung bình của cả cột
    const avgProgress = tasks.length > 0
        ? Math.round(tasks.reduce((sum, t) => sum + t.progress, 0) / tasks.length)
        : 0;

    return (
        // Khung cột: Rộng 320px (w-80), không bị co lại (shrink-0), nền tối
        <div className="w-80 shrink-0 bg-slate-900/60 border border-slate-800/80 
        rounded-2xl p-4 flex flex-col max-h-[calc(100vh-140px)]">

            {/* 2.1 Header của cột */}
            <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                    {/* Chấm tròn trạng thái */}
                    <span className={`w-2.5 h-2.5 rounded-full ${colorDot}`}></span>
                    <h2 className="font-semibold text-sm text-slate-200">{title}</h2>
                    {/* Huy hiệu đếm số lượng task */}
                    <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 font-mono">
                        {tasks.length}
                    </span>
                </div>
                {/* Tiến độ trung bình */}
                <span className="text-xs font-mono text-slate-500">{avgProgress}%</span>
            </div>



            {/* 2.2 Thân cột: Danh sách các TaskCard, có thanh cuộn dọc khi danh sách dài */}
            <div className="flex flex-col gap-3 overflow-y-auto flex-1 pr-1 mb-3 custom-scrollbar">
                {tasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                ))}
            </div>


            {/* 2.3 Nút thêm task mới ở đáy cột */}
            <button className="w-full py-2 border border-dashed border-slate-800 
            hover:border-slate-700 hover:bg-slate-800/40 rounded-xl text-xs font-medium 
            text-slate-400 hover:text-slate-200 transition">
                + Thêm task mới
            </button>
        </div>
    )
}