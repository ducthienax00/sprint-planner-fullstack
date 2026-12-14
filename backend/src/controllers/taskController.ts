import { Request, Response } from "express";
import { ColumnId, taskRepository, TaskType } from "../repositories/taskRepository";

// 1. Danh sách giá trị hợp lệ để kiểm tra dữ liệu đầu vào (khớp với CHECK trong PostgreSQL)
const VALID_TYPES: TaskType[] = ["Strory", "Bug", "Epic", "Meeting"]
const VALID_COLUMNS: ColumnId[] = [
    "backlog",
    "in_progress",
    "ready_to_deploy",
    "returned_from_test",
]

// Hàm phụ trợ: Thu hẹp kiểu req.params.id trong Express 5 về string an toàn
function getParamId(req: Request): string {
    return Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
}

// 2. Tầng Controller: Xử lý HTTP Request/ Request cho tài nguyên Task
export const taskController = {
    // 2.1 [GET] /api/tasks - Lấy danh sách task (hỗ trợ lọc ?search=...&columnId=...)
    async getTasks(req: Request, res: Response): Promise<void> {
        try {
            const search = typeof req.query.search === "string" ? req.query.search : undefined
            const columnId = typeof req.query.columnId === "string" ? req.query.columnId : undefined

            if (columnId && !VALID_COLUMNS.includes(columnId as ColumnId)) {
                res.status(400).json({
                    success: false,
                    message: "columnId không hợp lệ",
                })
                return
            }

            const tasks = await taskRepository.findAll(search, columnId)
            res.status(200).json({
                success: true,
                data: tasks,
                message: "Lấy danh sách task thành công",
            })
        } catch (error) {
            console.log("[getTask Error]:", error)
            res.status(500).json({
                success: false,
                message: "Lỗi máy chủ khi lấy danh sách task",
            })
        }
    },


}