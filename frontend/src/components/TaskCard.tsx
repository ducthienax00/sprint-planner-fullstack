import type { Task, TaskType } from "../types/task";



// 1. Bảng tạo màu sắc tương thích cho từng loại task
const typeColors: Record<TaskType, string> = {
    Story: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    Bug: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    Epic: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    Meeting: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
}

// 2. Component nhận dữ liệu một task qua Props
export default function TaskCard({ task }: { task: Task }) {
    return (
        //Khung Card: Nền tối, viền mờ, khi di chuột vào thì sáng nhẹ
        <div className="bg-slate-900/90 border border-slate-800 
    hover:border-slate-700 rounded-xl p-3.5 shadow-sm 
    transition cursor-pointer flex flex-col gap-2.5">
            {/* 2.1 Hàng đầu: Tag loại công việc và ngày hạn chót */}
            <div className="flex items-center justify-between text-xs">
                <span className={`px-2 py-0.5 rounded border 
                    text-[11px] font-medium ${typeColors[task.type]}`}>
                    {task.type}
                </span>
                {task.dueDate && (
                    <span className="text-slate-400 font-mono text-[11px]">
                        📅 {task.dueDate}
                    </span>
                )}
            </div>

            {/* 2.2 Tiêu đề công việc */}
            <h3 className="text-sm font-medium text-slate-200 line-clamp-2 leading-snug">
                {task.title}
            </h3>

            {/* 2.3 Thanh tiến độ (Progress bar) */}
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <div className="bg-indigo-500 h-full transition-all duration-300"
                    style={{ width: `${task.progress}%` }}>
                </div>
            </div>

            {/* 2.4 Hàng cuối: Con số % tiến đố và Avartar người làm */}
            <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono text-[11px]">{task.progress}%</span>
                <div className="w-6 h-6 rounded-full bg-slate-800 border 
                border-slate-700 flex items-center justify-center text-[10px] 
                font-bold text-indigo-400">
                    {task.assignee}
                </div>
            </div>

        </div >
    )
}