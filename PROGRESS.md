# 📝 NHẬT KÝ TIẾN ĐỘ HỌC TẬP - DỰ ÁN SPRINT PLANNER (CHUẨN THỰC TẬP 8 TUẦN)

> **Học viên:** Hoàng Đức Thiện  
> **Cập nhật lần cuối:** 15/09/2026 - 13:30  
> **Trạng thái hiện tại:** **HOÀN THÀNH 100% TUẦN 1 (FE NỀN TẢNG & KANBAN UI)**. Đã xây dựng hoàn chỉnh Header, Toolbar, TaskCard, Mock Data 8 task, Cột Kanban (`Column.tsx`) và Bảng điều phối (`KanbanBoard.tsx`), ghép mượt mà vào `App.tsx`. Toàn bộ tiến trình đồ án đạt **~25%**. Sẵn sàng bước sang **Tuần 2: Backend RESTful API & PostgreSQL Database**.

---

## 🎯 ĐỊNH HƯỚNG DỰ ÁN: FORM THỰC TẬP DOANH NGHIỆP (`Internship-Plan.xlsx`)
- **Bài toán nghiệp vụ:** Ứng dụng **Sprint Planner** (Agile Kanban Board 4 cột, Drag & Drop, Optimistic Update, Undo/Redo 10 bước).
- **Quy chuẩn kỹ thuật:**
  - **Database:** PostgreSQL 16 (Port 5432) + SQL thuần.
  - **Backend:** Node.js + Express 5 (TypeScript) chạy cổng 4000.
  - **Frontend:** React 19 + Vite 8 + TypeScript chạy cổng 3000 + Tailwind CSS v3.4.

---

## ✅ CÁC BƯỚC ĐÃ HOÀN THÀNH

### Session 1 & 2: Nền Tảng TypeScript & Tư Duy Backend Cốt Lõi
1. Khởi chạy Docker container, hiểu bản chất `dependencies` vs `devDependencies`.
2. Cấu hình `tsconfig.json` và `.env`.
3. Làm chủ bản chất 6 câu hỏi cốt lõi về TypeScript Interface, OOP inheritance (`extends Document`), Async/Await và cơ chế băm mật khẩu `bcryptjs`.

---

### Session 3: Setup Bộ Khung Chuẩn Doanh Nghiệp (Tuần 0 & Đầu Tuần 1)
1. **Docker Compose PostgreSQL (Port 5432):** Cấu hình volume, xử lý xung đột cổng (Port Conflict) với Windows Service.
2. **Backend Express (Port 4000):** Kết nối Connection Pool `pg`, xử lý triệt để lỗi ES Modules Hoisting `dotenv`.
3. **Frontend React/Vite (Port 3000):** Cài đặt Tailwind CSS v3.4 ổn định, cấu hình `tailwind.config.js` và `index.css`.
4. **Kiến trúc Component-Driven:** Tạo `src/components/`, viết xong `Header.tsx` và gắn vào `App.tsx`.

---

### Session 4: Hoàn Thiện Toolbar, TaskCard & Làm Chủ React Props (10/09/2026)
1. Lập Bản đồ Lộ trình Học Tự Do (7 Chặng theo các khối học 45 - 90 phút).
2. Viết xong `Toolbar.tsx` (Tìm kiếm, lọc loại task, nút Undo/Redo) và ghép vào `App.tsx`.
3. Định nghĩa Interface chuẩn `src/types/task.ts` (`TaskType`, `ColumnId`, `Task`).
4. Viết xong `TaskCard.tsx`, làm chủ cơ chế **React Props** và xử lý lỗi Trang trắng khi thiếu Props.

---

### Session 5: Xây Dựng Mock Data & Component Cột Kanban (11/09/2026)
1. **Tạo bộ dữ liệu mẫu phong phú (`src/mock/task.ts`):** 8 task mẫu đa dạng thể loại (`Story`, `Bug`, `Epic`, `Meeting`) phân bổ đều vào 4 cột trạng thái.
2. **Xây dựng Component `src/components/Column.tsx`:**
   - Thuật toán tính % hoàn thành trung bình của cả cột bằng `Array.prototype.reduce()`.
   - Duyệt danh sách card bằng `.map()` với cú pháp auto-return JSX.
   - Cấu hình layout cột co giãn thông minh `max-h-[calc(100vh-140px)]`.

---

### Session 6: Về Đích Tuần 1 - Hoàn Thiện KanbanBoard & Ghép App (15/09/2026)
1. **Viết Component `src/components/KanbanBoard.tsx`:**
   - Cấu hình danh sách 4 cột chuẩn: Cần làm (Backlog), Đang xử lý (In progress), Sẵn sàng deploy, Test trả về.
   - Áp dụng thuật toán `.filter()` phân tách chính xác danh sách task từ `initialTask` theo từng `columnId`.
   - Layout cuộn ngang thông minh bằng Flexbox (`overflow-x-auto flex gap-6`).
2. **Tích hợp trọn vẹn vào `src/App.tsx`:**
   - Thay thế toàn bộ phần xem thử demo cũ bằng `<KanbanBoard />`.
   - Bảng Kanban 4 cột hiển thị trực quan, mượt mà trên `http://localhost:3000`.
---

### Session 7: Ngày 1 Tuần 2 - Thiết Kế CSDL PostgreSQL & Chạy Migration Script (22/09/2026)
1. **Thiết kế lược đồ quan hệ DDL cho bảng `tasks`:**
   - Các trường dữ liệu chuẩn: `id VARCHAR(50) PRIMARY KEY`, `title VARCHAR(255) NOT NULL`.
   - Ràng buộc `CHECK (type IN (...))` và `CHECK (column_id IN (...))` kiểm soát chặt chẽ giá trị cho phép.
   - Ràng buộc `CHECK (progress >= 0 AND progress <= 100)` chặn dữ liệu rác ngay ở tầng Database.
   - Ứng dụng kiểu dữ liệu đặc sản của PostgreSQL: `TEXT[]` để lưu mảng `tags` trực tiếp mà không cần sinh bảng phụ.
   - Quản lý thời gian tự động: `created_at` và `updated_at` kèm múi giờ.
2. **Viết kịch bản tự động hóa `backend/src/scripts/initDb.ts`:**
   - Sử dụng Parameterized Queries (`$1, $2, ...`) chống tấn công SQL Injection.
   - Áp dụng kỹ thuật `ON CONFLICT (id) DO NOTHING` đảm bảo tính lũy đẳng (chạy lại script an toàn, không báo lỗi trùng ID).
   - Truy vấn xác thực bằng `SELECT` và in dữ liệu trực quan bằng `console.table()`.
   - Quản lý đóng ngắt kết nối `pool.end()` trong khối `finally`.
3. **Thêm shortcut tiện ích:** Đã gắn `"db:init": "tsx src/scripts/initDb.ts"` vào `package.json` (chỉ cần gõ `npm run db:init`).
4. **Kiểm tra biên dịch & thực thi:** Script chạy thành công 100%, nạp trọn vẹn 8 task mẫu vào PostgreSQL! `npx tsc --noEmit` đạt 0 lỗi!

---

### Session 8: Ngày 2 Tuần 2 - Xây Dựng Tầng Repository Data Access Layer (23/09/2026)
1. **Hoàn thiện `backend/src/repositories/taskRepository.ts`:**
   - Định nghĩa các Types/Interfaces: `TaskType`, `ColumnId`, `Task`, `CreateTaskDto`, `UpdateTaskDto`.
   - Viết 5 hàm CRUD chuẩn Clean Architecture:
     - `findAll(search, columnId)`: Tìm kiếm linh hoạt với `ILIKE` và lọc theo trạng thái cột, sắp xếp theo thời gian tạo.
     - `findById(id)`: Lấy chi tiết 1 task theo khóa chính.
     - `create(data)`: Tự sinh ID độc nhất timestamp, dùng `RETURNING *` để trả về ngay bản ghi vừa tạo.
     - `update(id, data)`: Cập nhật an toàn với kiểm tra giá trị cũ, tự động cập nhật `updated_at = CURRENT_TIMESTAMP`.
     - `delete(id)`: Xóa task và trả về `boolean` dựa trên `result.rowCount`.
   - Áp dụng kỹ thuật SQL Aliases `"columnId"`, `"dueDate"`, `"createdAt"`, `"updatedAt"` giúp dữ liệu từ PostgreSQL trả về tự động khớp 100% với Frontend TypeScript.
2. **Kiểm tra biên dịch:** `npx tsc --noEmit` đạt chuẩn **0 lỗi**!

---

## 📈 TỔNG KẾT TIẾN ĐỘ HIỆN TẠI
- **Tiến độ Tuần 0 (Khởi động & Base Code):** **~90%**.
- **Tiến độ Tuần 1 (FE Nền tảng & Kanban UI):** **100% (HOÀN THÀNH TRỌN VẸN)** 🎉.
- **Tiến độ Tuần 2 (Backend RESTful API & PostgreSQL):** **~50%** (Hoàn thành Ngày 1 & Ngày 2).
- **Tiến độ Toàn bộ Lộ trình 8 Tuần:** **~31%**.

---

## 📅 KẾ HOẠCH CHO BUỔI TIẾP THEO (NGÀY 3 CỦA TUẦN 2)

> **Trọng tâm Ngày 3:** Xây dựng Tầng Controller & Xử lý nghiệp vụ (`backend/src/controllers/taskController.ts`).

1. Viết bộ 5 hàm điều khiển: `getTasks`, `getTaskById`, `createTask`, `updateTask`, `deleteTask`.
2. Defensive Coding: Kiểm tra dữ liệu đầu vào bắt buộc, validate tiến độ trong khoảng 0-100.
3. Chuẩn hóa format Response JSON chuẩn doanh nghiệp: `{ success: boolean, data?: any, message?: string }`.


