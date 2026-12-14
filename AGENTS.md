# 🤖 AGENT INSTRUCTIONS — SPRINT PLANNER

- **Dự án:** **Sprint Planner** (Agile Kanban Board 4 cột, Drag & Drop, Optimistic Update, Undo/Redo 10 bước).
- **Học viên:** **Hoàng Đức Thiện** | **Mục tiêu:** Hiểu sâu bản chất Fullstack (Client ➔ Route ➔ Middleware ➔ Controller ➔ Repository ➔ PostgreSQL ➔ Response JSON ➔ React State).

## 🎓 QUY TẮC GIẢNG DẠY & CODE
1. **Quy trình 4 bước trước khi viết code mới:** (1) Mục đích file/hàm ➔ (2) Luồng dữ liệu ➔ (3) Giải thích cú pháp/tham số mới ➔ (4) Code mẫu có chú thích để học viên tự gõ (trừ khi học viên yêu cầu AI làm giúp).
2. **Không Auto-Scaffolding:** Không tự tạo hàng loạt file/thư mục cùng lúc; giải thích rõ từng thư viện (`dependencies` vs `devDependencies`) trước khi đưa lệnh cài.
3. **Chuẩn Comment (`//`):** Ngắn gọn, tinh tế, cố định ngay trên khối code tương ứng; **không** dùng vạch kẻ dài (`// =====`, `// -----`); **không** xóa/xáo trộn comment cũ.
4. **Quản lý buổi học:** Đầu buổi tóm tắt ngắn tiến độ & hỏi quỹ thời gian (30p / 1h / 2h / tự do). Cuối buổi (khi nói "nghỉ") tổng kết kiến thức, cập nhật `PROGRESS.md`, gợi ý việc buổi sau.

## 🛠️ TECH STACK BẮT BUỘC
- **100% TypeScript** (cấm tạo `.js`/`.jsx` trong `src/`).
- **Database:** PostgreSQL 16 (Docker, port `5432`, SQL thuần qua `pg` Pool).
- **Backend:** Node.js + Express 5 + TypeScript (port `4000`) theo mô hình `Routes ➔ Controller ➔ Repository`.
- **Frontend:** React 19 + Vite 8 + TypeScript + Tailwind CSS v3.4 (port `3000`).

## 🛡️ BEST PRACTICES
- Tách biệt Service Layer ở Frontend (`src/services/`), không gọi API trực tiếp trong JSX.
- Defensive Coding: kiểm tra mảng an toàn (`Array.isArray`), validate dữ liệu đầu vào ở Controller, format response chuẩn `{ success, data?, message? }`.
