export default function Toolbar() {
    return (
        // Thẻ bọc toàn bộ thanh công cụ
        <section className="px-6 py-3 border-b border-slate-800 bg-slate-900/40 flex flex-wrap items-center justify-between gap-4">

            {/* 1. Cụm bên trái: Ô tìm kiếm VÀ Nút lọc */}
            <div className="flex items-center gap-3">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="🔍 Tìm kiếm task..."
                        className="w-64 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                    />
                </div>

                {/* Nút lọc nằm cạnh ô input */}
                <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 transition">
                    Lọc loại task ▾
                </button>
            </div>

            {/* 2. Cụm bên phải: Thẻ bọc flex chứa 2 nút Undo / Redo */}
            <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 transition flex items-center gap-1">
                    <span>↶</span> Undo
                </button>
                <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-medium text-slate-300 transition flex items-center gap-1">
                    <span>↷</span> Redo
                </button>
            </div>

        </section>
    );
}
