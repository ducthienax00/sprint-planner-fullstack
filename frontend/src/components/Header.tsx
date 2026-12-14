export default function Header() {
    return (
        <header className="h-16 
        border-b 
        border-slate-800 
        bg-slate-900/80 
        backdrop-blur 
        px-6 flex 
        items-center 
        justify-between 
        sticky top-0 z-10">

            {/* 1. Bên trái: Logo và Tên dự án */}
            <div className="flex
            items-center gap-3">
                <div className="w-9 h-9 rounded-lg 
                bg-indigo-600 flex items-center justify-center
                font-bold text-white shadow-lg shadow-indigo-500/20">
                    ⚡
                </div>
                <div >
                    <h1 className="font-bold text-base text-white leading-none">
                        Lightning Sprint
                    </h1>
                    <span className="text-xs text-slate-400">
                        Agile Kanban Board • Sprint 1
                    </span>
                </div>
            </div>


            {/* 2. Bên phải: Avatar người dùng */}
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 border
                border-slate-700 flex items-center
                justify-center text-xs font-semibold text-indigo-400">
                    HT
                </div>
            </div>


        </header>
    )
}