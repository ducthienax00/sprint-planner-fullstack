import dotenv from 'dotenv';

// 1.  Nạp biến môi trường từ .env (dặt đầu tiên để ưu tiên cả hệ thống đọc được cấu hình)
dotenv.config()

import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';


// 2. Khởi tạo ứng dụng Express và xác định cổng kết nối
const app: Application = express()
const PORT = process.env.PORT || 5000

// 3. Mở kết nối tới cơ sở dữ liệu MongoDB
connectDB()

// 4. Gắn các middleware cốt lõi
// cors: Mở quyền cho frontend (cổng 5173) gọi sang
// express.json: Chuyển dữ liệu JSON gửi lên thành req.body
app.use(cors())
app.use(express.json())


// 5. Tuyến kiểm tra trạng thái hoạt động của server (Health Check)
app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'success',
        message: '⚡ Chào mừng bạn đến với API Hệ thống LIGHTNING PC!',
        timestamp: new Date().toISOString(),
    })
})

// 6. Lắng nghe yêu cầu kết nối trên cổng PORT
app.listen(PORT, () => {
    console.log(`🚀 [Server]: Server đang chạy mượt mà tại địa chỉ: http://localhost:${PORT}`)
})