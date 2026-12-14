# ⚡ SPRINT PLANNER — FULLSTACK KANBAN BOARD

Ứng dụng quản lý công việc Agile Kanban Board 4 cột (Backlog, In Progress, Ready to Deploy, Returned from Test) với Drag & Drop, Optimistic Update và Undo/Redo 10 bước.

- **Tác giả:** Hoàng Đức Thiện
- **Tech Stack:** React 19 + Vite 8 + Tailwind CSS v3.4 (`:3000`) | Node.js + Express 5 + TypeScript (`:4000`) | PostgreSQL 16 Docker (`:5432`)

## 📁 CẤU TRÚC DỰ ÁN

```text
sprint-planner-fullstack/
├── AGENTS.md                 # Quy tắc giảng dạy & tech stack cho AI Agent
├── PROGRESS.md               # Nhật ký tiến độ học tập
├── docker-compose.yml        # PostgreSQL 16 container (port 5432)
├── backend/
│   └── src/
│       ├── config/           # Kết nối PostgreSQL Pool
│       ├── scripts/initDb.ts # Khởi tạo bảng & dữ liệu mẫu (npm run db:init)
│       ├── repositories/     # Truy vấn SQL thuần (taskRepository.ts)
│       ├── controllers/      # Xử lý nghiệp vụ & validate (taskController.ts)
│       ├── routes/           # Định tuyến RESTful API
│       └── server.ts         # Entrypoint Express 5
└── frontend/
    └── src/
        ├── types/            # TypeScript Interfaces (task.ts)
        ├── mock/             # Dữ liệu mẫu ban đầu
        ├── components/       # Header, Toolbar, KanbanBoard, Column, TaskCard
        └── App.tsx
```

## 🚀 LỆNH CHẠY NHANH
- **Database:** `docker compose up -d` ➔ `cd backend && npm run db:init`
- **Backend:** `cd backend && npm run dev`
- **Frontend:** `cd frontend && npm run dev`
