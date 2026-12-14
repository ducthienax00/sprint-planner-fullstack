import { Request, Response } from "express";
import { ColumnId, taskRepository, TaskType } from "../repositories/taskRepository";

// 1. Danh sách giá trị hợp lệ để kiểm tra dữ liệu đầu vào (khớp với CHECK trong PostgreSQL)
const VALID_TYPES: TaskType[] = ["Story", "Bug", "Epic", "Meeting"]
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

    // 2.2 [GET] /api/tasks/:id - Lấy địa chỉ tiết 1 task theo ID
    async getTaskById(req: Request, res: Response): Promise<void> {
        try {
            const id = getParamId(req);
            const task = await taskRepository.findById(id);

            if (!task) {
                res.status(404).json({
                    success: false,
                    message: "Không tìm thấy task",
                })
                return
            }

            res.status(200).json({
                success: true,
                data: task,
                message: "Lấy chi tiết task thành công",
            })
        } catch (error) {
            console.log("[getTaskById]:", error)
            res.status(500).json({
                success: false,
                message: "Lỗi máy chủ khi lấy chi tiết task",
            })
        }
    },

    // 2.3 [POST] /api/tasks - Tạo mới 1 task
    async createTask(req: Request, res: Response): Promise<void> {
        try {
            const { title, type, columnId, tags, progress, assignee, dueDate } = req.body

            // Validate các trường hợp bắt buộc và giá trị hợp lệ
            if (typeof title !== "string" || !title.trim()) {
                res.status(400).json({
                    success: false,
                    message: "Tiêu đề (title) không được để trống"
                })
                return
            }

            if (!VALID_TYPES.includes(type)) {
                res.status(400).json({
                    success: false,
                    message: "Loại task (type) không hợp lệ",
                })
                return
            }

            if (columnId !== undefined && !VALID_COLUMNS.includes(columnId)) {
                res.status(400).json({
                    success: false,
                    message: "columnId không hợp lệ"
                })
                return
            }

            if (progress !== undefined && (typeof progress !== "number" || progress < 0 || progress > 100)) {
                res.status(400).json({
                    success: false,
                    message: "Tiến độ (progress) phải từ 0 đến 100",
                })
                return
            }

            const newTask = await taskRepository.create({
                title: title.trim(),
                type,
                columnId,
                tags: Array.isArray(tags) ? tags : [],
                progress,
                assignee,
                dueDate,
            })

            res.status(201).json({
                success: true,
                data: newTask,
                message: "Tạo task mới thành công",
            })
        } catch (error) {
            console.error("[createTask Error]:", error)
            res.status(500).json({
                success: false,
                message: "Lỗi máy chủ khi tạo task",
            })
        }
    },

}