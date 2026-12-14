// 1. Định nghĩa các loại Task cho phép trong hệ thống
export type TaskType = 'Story' | 'Bug' | 'Epic' | 'Meeting'

// 2. Định nghĩa 4 cột tráng thái cố định của kanban
export type ColumnId = 'backlog' | 'in_progress' | 'ready_to_deploy' | 'returned_from_test'

// 3. Interface chuẩn của một Task 
export interface Task {
    id: string;
    title: string;
    type: TaskType;
    columnId: ColumnId;
    progress: number;
    assignee: string;
    dueDate?: string;
    tags: string[];
    description?: string;
}