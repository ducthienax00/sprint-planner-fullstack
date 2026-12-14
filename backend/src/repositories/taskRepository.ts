import pool from "../config/db";

// 1. Định nghĩa các kiểu dữ liệu cốt lõi của Task ở Backend
export type TaskType = 'Story' | 'Bug' | 'Epic' | 'Meeting';
export type ColumnId = 'backlog' | 'in_progress' | 'ready_to_deploy' | 'returned_from_test';

export interface Task {
    id: string;
    title: string;
    type: TaskType
    columnId: ColumnId;
    progress: number;
    assignee: string;
    dueDate?: string | null;
    tags: string;
    description?: string | null;
    createdAt?: string;
    updatedAt?: string;
}

// Kiểu dữ liệu khi tạo mới task (id tự sinh, progress mặc định là 0 nếu không truyền)
export interface CreateTaskDto {
    title: string;
    type: TaskType;
    columnId: ColumnId;
    progress?: number;
    assignee: string;
    dueDate?: string | null;
    tags?: string[];
    description?: string | null;
}

// Kiểu dữ liệu khi cập nhật task (các trường hợp có thể tùy chọn)
export interface UpdateTaskDto {
    title?: string;
    type?: TaskType;
    columnId?: ColumnId;
    progress?: number;
    assignee?: string;
    dueDate?: string;
    tags?: string[];
    description?: string | null;
}

// Chuỗi truy vấn SELECT mẫu đồng bộ tên thuộc tính cho Frontend
const BASE_SELECT = `
    SELECT
        id,
        title,
        type,
        column_id AS "columnId",
        progress,
        assignee,
        due_date AS "dueDate",
        tags,
        description,
        created_at AS "createdAt",
        updated_at AS "updatedAt"
    FROM tasks
`;

// 2. Tầng Repository: Đóng gói toàn ộ 5 thao tác CRUD với PostgreSQL
export const taskRepository = {
    // 2.1 Lấy toàn bộ danh sách task (hỗ trợ tìm kiếm từ khóa và lọc theo cột)
    async findAll(search?: string, columnId?: string): Promise<Task[]> {
        let query = `${BASE_SELECT} WHERE 1=1`;
        const parmas: any[] = [];

        // Lọc theo cột nếu có
        if (columnId) {
            parmas.push(columnId);
            query += ` AND column_id = $${parmas.length}`;
        }

        // Tìm kiếm theo tiêu đề nếu có
        if (search) {
            parmas.push(`%${search}%`);
            query += ` AND title ILIKE $${parmas.length}`;
        }

        query += ` ORDER BY created_at ASC`;

        const result = await pool.query(query, parmas);
        return result.rows;
    },

    // 2. Lấy chi tiết 1 task theo ID
    async findById(id: string): Promise<Task | null> {
        const query = `${BASE_SELECT} WHERE id = $1;`;
        const result = await pool.query(query, [id]);
        return result.rows[0] || null;
    },

    // 2.3 Tạo mới 1 task (sử dụng RETURNING * để lấy lại task vừa tạo)
    async create(data: CreateTaskDto): Promise<Task> {

        const id = `tasks-${Date.now()}`; // Tự sinh ID độc nhất dựa trên timestamp
        const progress = data.progress ?? 0;
        const tags = data.tags ?? [];

        const query = `
            INSERT INTO tasks (id, title, type, column_id, progress, assignee, due_date, tags, description)
            VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
            RETURNING
                id,
                title,
                type,
                column_id AS "columnId",
                progress,
                assignee,
                due_date AS "dueDate",
                tags,
                description,
                created_at AS "createdAt",
                updated_at AS "updatedAt";
        `;

        const parmas = [
            id,
            data.title,
            data.type,
            data.columnId,
            progress,
            data.assignee,
            data.dueDate || null,
            tags,
            data.description || null
        ];

        const result = await pool.query(query, parmas);
        return result.rows[0];
    },

    // 2.4 Cập nhật task theoID
    async update(id: string, data: UpdateTaskDto): Promise<Task | null> {
        // Lấy dữ liệu hiện tại để đảm bảo không bị ghi đè thành null
        const currentTask = await this.findById(id);
        if (!currentTask) return null;

        const updateTitle = data.title ?? currentTask.title;
        const updateType = data.type ?? currentTask.type;
        const updateColumnId = data.columnId ?? currentTask.columnId;
        const updateProgress = data.progress ?? currentTask.progress;
        const updateAssignee = data.assignee ?? currentTask.assignee;
        const updateDueDate = data.dueDate !== undefined ? data.dueDate : currentTask.dueDate;
        const updateTags = data.tags ?? currentTask.tags;
        const updateDescription = data.description !== undefined ? data.description : currentTask.description;

        const query = `
            UPDATE tasks
            SET
                title = $1,
                type = $2,
                column_id = $3,
                progress = $4,
                assignee = $5,
                due_date = $6,
                tags = $7,
                description = $8,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $9
            RETURNING
                id,
                title,
                type,
                column_id AS "columnId",
                progress,
                assignee,
                due_date AS "dueDate",
                tags,
                description,
                created_at AS "createdAt",
                updated_at AS "updatedAt";
        `;

        const params = [
            updateTitle,
            updateType,
            updateColumnId,
            updateProgress,
            updateAssignee,
            updateDueDate,
            updateTags,
            updateDescription,
            id
        ];

        const result = await pool.query(query, params);
        return result.rows[0] || null;
    },

    // 2.5 Xóa task theo ID
    async delete(id: string): Promise<boolean> {
        const query = `DELETE FROM tasks WHERE id = $1`;
        const result = await pool.query(query, [id]);
        return (result.rowCount ?? 0) > 0;
    }
}