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
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 transition-transform duration-200 hover:scale-105">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                </div>
                <div>
                    <h1 className="font-bold text-base text-white leading-none tracking-tight">
                        Lightning Sprint
                    </h1>
                    <span className="text-xs text-slate-400">
                        Agile Kanban Board • Sprint 1
                    </span>
                </div>
            </div>

            {/* 2. Bên phải: Avatar người dùng */}
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    aria-label="Hồ sơ người dùng"
                    className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-semibold text-teal-400 cursor-pointer transition-colors duration-200 hover:border-teal-500/60 hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                    HT
                </button>
            </div>


        </header>
    )
}