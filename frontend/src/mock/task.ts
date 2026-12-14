import type { Task } from "../types/task";


// Mảng 8 task mẫu chuẩn đại diện cho 4 cột trạng thái
export const initialTask: Task[] = [
    // Cột 1: Backlog
    {
        id: 'task-1',
        title: 'Thiết kế lược đồ CSDL quan hệ PosgreSQL',
        type: 'Epic',
        columnId: 'backlog',
        progress: 0,
        assignee: 'HT',
        dueDate: '15 Sep',
        tags: ['Database', 'PostgreSQL'],
        description: 'Thiết kế các bảng user, sprints, tasks có khóa ngoại liên kết.',
    },
    {
        id: 'task-2',
        title: 'Nghiên cứu tài liệu Swagger API Docker',
        type: 'Meeting',
        columnId: 'backlog',
        progress: 10,
        assignee: 'AD',
        dueDate: '16 Sep',
        tags: ['Research'],
    },

    // Cột 2: In progress
    {
        id: 'task-3',
        title: 'Xây dựng giao diện Kanban 4 cột bằng Tailwind',
        type: 'Story',
        columnId: 'in_progress',
        progress: 60,
        assignee: 'HT',
        dueDate: '12 Sep',
        tags: ['Frontend', 'UI'],
    },
    {
        id: 'task-4',
        title: 'Cài đặt Store quản lý trạng thái toàn cục Zustand',
        type: 'Story',
        columnId: 'in_progress',
        progress: 30,
        assignee: 'HT',
        dueDate: '14 Sep',
        tags: ['Frontend', 'State'],
    },
    {
        id: 'task-5',
        title: 'Sửa lỗi xung đột cổng Docker Compse',
        type: 'Bug',
        columnId: 'in_progress',
        progress: 85,
        assignee: 'HT',
        dueDate: '11 Sep',
        tags: ['DevOps'],
    },

    // Cột 3: Ready to Deploy
    {
        id: 'task-6',
        title: 'Khởi tạo cấu trúc Repo Monorepo',
        type: 'Story',
        columnId: 'ready_to_deploy',
        progress: 100,
        assignee: 'HT',
        dueDate: '10 Sep',
        tags: ['Architecture'],
    },
    {
        id: 'task-7',
        title: 'Cấu hình Docker Compose PostgreSQL cổng 5432',
        type: 'Story',
        columnId: 'ready_to_deploy',
        progress: 100,
        assignee: 'HT',
        dueDate: '10 Sep',
        tags: ['Docker'],
    },

    // Cột 4: Returned from Test
    {
        id: 'task-8',
        title: 'Kiểm tra lỗi mất token khi F5 trình duyệt',
        type: 'Bug',
        columnId: 'returned_from_test',
        progress: 45,
        assignee: 'QA',
        dueDate: '13 Sep',
        tags: ['Auth', 'Security'],
        description: 'Tester phát hiện lỗi khi F5 thì biến state bị xóa trắng, cần lưu localStorage.',
    },

]