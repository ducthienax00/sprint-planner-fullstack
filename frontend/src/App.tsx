import Header from "./components/Header";
import KanbanBoard from "./components/KanbanBoard";
import TaskCard from "./components/TaskCard";
import Toolbar from "./components/Toolbar";
import type { Task } from "./types/task";


// 1. Dữ liệu cột task mẫu thử nghiệm
const demoTask: Task = {
  id: "task-1",
  title: "Khởi tạo Repo và cấu hình Docker PostgreSQL",
  type: "Story",
  columnId: "backlog",
  progress: 80,
  assignee: "HT",
  dueDate: "12 Sep",
  tags: ["DevOps", "PostgreSQL"],
}

export default function App() {
  return (
    //Khung màn hình nền tối toàn bộ trang
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* 1. Ghép mảnh header vào đỉnh trang */}
      <Header />

      {/* 2. Ghép mảnh Toolbar ngay dưới Header */}
      <Toolbar />

      {/* 3. Body: Hiển thị thử nghiệm tấm thẻ TaskCard  */}
      <KanbanBoard />

    </div>
  )
}