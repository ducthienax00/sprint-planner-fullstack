# 📝 TIẾN ĐỘ DỰ ÁN — SPRINT PLANNER

- **Học viên:** Hoàng Đức Thiện | **Cập nhật:** 14/12/2026
- **Tổng tiến độ:** **~31%** (Tuần 0: ~90% | Tuần 1: 100% | Tuần 2: ~50%)

## ✅ ĐÃ HOÀN THÀNH
- **Tuần 0 (Setup):** Docker PostgreSQL 16 (`5432`), Backend Express 5 (`4000`), Frontend React 19 + Vite 8 + Tailwind v3.4 (`3000`).
- **Tuần 1 (Kanban UI - 100%):** `Header.tsx`, `Toolbar.tsx`, `TaskCard.tsx`, `Column.tsx`, `KanbanBoard.tsx`, `src/types/task.ts`, `src/mock/task.ts`, ghép hoàn chỉnh vào `App.tsx` (đã tinh chỉnh UI theo `ui-ux-pro-max`).
- **Tuần 2 - Ngày 1 (`initDb.ts`):** Thiết kế bảng `tasks` (CHECK constraints, `TEXT[]` cho `tags`), script migration `npm run db:init` chống SQL Injection & `ON CONFLICT DO NOTHING`.
- **Tuần 2 - Ngày 2 (`taskRepository.ts`):** Hoàn thiện 5 hàm CRUD (`findAll`, `findById`, `create`, `update`, `delete`) với SQL Aliases khớp Frontend, `npx tsc --noEmit` 0 lỗi.

## 🚧 ĐANG THỰC HIỆN (TUẦN 2 - NGÀY 3)
- **`backend/src/controllers/taskController.ts`:**
  - [x] `VALID_TYPES`, `VALID_COLUMNS`, `getParamId`, `getTasks` *(cần sửa typo `"Strory"` ➔ `"Story"`)*
  - [ ] `getTaskById`, `createTask`, `updateTask`, `deleteTask`

## 📅 KẾ HOẠCH TIẾP THEO
1. Hoàn thiện 4 hàm còn lại trong `taskController.ts` với Defensive Coding & response `{ success, data?, message? }`.
2. Tạo `taskRoutes.ts`, gắn vào `server.ts` và test API bằng Postman/Thunder Client.
