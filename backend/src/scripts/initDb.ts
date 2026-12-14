import pool from "../config/db";

// 1. Dữ liệu mẫu 8 task ban đầu (đồng bộ chính xác với mock frontend)
const initialTask = [
    {
        id: 'task-1',
        title: 'Thiết kế lược đồ CSDL quan hệ PostgreSQL',
        type: 'Epic',
        columnId: 'backlog',
        progress: 0,
        assignee: 'HT',
        dueDate: '15 Sep',
        tags: ['Database', 'PostgreSQL'],
        description: 'Thiết kế các bảng user, sprints, task có khóa ngoại liên kết.'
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
        description: null
    },
    {
        id: 'task-3',
        title: 'Xây dựng giao diện Kanban 4 cột bằng Tailwind',
        type: 'Story',
        columnId: 'in_progress',
        progress: 60,
        assignee: 'HT',
        dueDate: '12 Sep',
        tags: ['Frontend', 'UI'],
        description: null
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
        description: null
    },
    {
        id: 'task-5',
        title: 'Sửa lỗi xung đột cổng Docker Compose',
        type: 'Bug',
        columnId: 'in_progress',
        progress: 85,
        assignee: 'HT',
        dueDate: '11 Sep',
        tags: ['DevOps'],
        description: null
    },
    {
        id: 'task-6',
        title: 'Khởi tạo cấu trúc Repo Monorepo',
        type: 'Story',
        columnId: 'ready_to_deploy',
        progress: 100,
        assignee: 'HT',
        dueDate: '10 Sep',
        tags: ['Architecture'],
        description: null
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
        description: null
    },
    {
        id: 'task-8',
        title: 'Kiểm tra lỗi mất token khi F5 trình duyệt',
        type: 'Bug',
        columnId: 'returned_from_test',
        progress: 45,
        assignee: 'QA',
        dueDate: '13 Sep',
        tags: ['Auth', 'Security'],
        description: 'Tester phát hiện lỗi khi F5 thì state bị xóa trắng, cần lưu localStorage.'
    },
];

// 2. Hàm thực thi khởi tạo Database và nạp dữ liệu
async function initDatabase() {
    console.log('⏳ [DB Init]: Đang kết nối và khởi tạo CSDL PostgreSQL...');

    try {
        // 2.1 Tạo bảng tasks (DDL) với các ràng buộc dữ liệu chặt chẽ
        await pool.query(`
            CREATE TABLE IF NOT EXISTS tasks (
                id VARCHAR(50) PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                type VARCHAR(50) NOT NULL CHECK (type IN ('Story', 'Bug', 'Epic', 'Meeting')),
                column_id VARCHAR(50) NOT NULL CHECK (column_id IN ('backlog', 'in_progress', 'ready_to_deploy', 'returned_from_test')),
                progress INT NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
                assignee VARCHAR(50) NOT NULL,
                due_date VARCHAR(50),
                tags TEXT[] DEFAULT '{}',
                description TEXT,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            );
        `);

        console.log('✅ [DB Init]: Bảng "tasks" đã được tạo thành công!');

        // 2.2 Nạp 8 task mẫu (DML) với cơ chế chống trùng lặp ID
        for (const task of initialTask) {
            await pool.query(
                `
                INSERT INTO tasks (id, title, type, column_id, progress, assignee, due_date, tags, description)
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
                ON CONFLICT (id) DO NOTHING;
                `,
                [
                    task.id,
                    task.title,
                    task.type,
                    task.columnId,
                    task.progress,
                    task.assignee,
                    task.dueDate,
                    task.tags,          // Đã bổ sung tags vào đây
                    task.description
                ]
            );
        }

        console.log(`✅ [DB Init]: Đã nạp thành công ${initialTask.length} task mẫu vào bảng!`);

        // 2.3 Truy vấn kiểm tra dữ liệu vừa nạp thực tế
        const result = await pool.query(
            'SELECT id, title, type, column_id, progress, assignee FROM tasks ORDER BY id ASC;'
        );
        console.log('\n📊 [Dữ liệu thực tế trong PostgreSQL]:');
        console.table(result.rows);

    } catch (error) {
        console.error('❌ [DB Init Error]: Có lỗi xảy ra khi khởi tạo CSDL:', error);
    } finally {
        // 2.4 Ngắt kết nối Pool an toàn để tiến trình kết thúc sạch sẽ
        await pool.end();
        console.log('🔌 [DB Init]: Đã ngắt kết nối Pool an toàn.');
    }
}

// 3. Khởi chạy hàm
initDatabase();
