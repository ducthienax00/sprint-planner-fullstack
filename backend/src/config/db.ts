import dotenv from 'dotenv';
dotenv.config()

import { Pool } from 'pg';

// 1. Khởi tạo container Pool để kết nối tới PostgreSQL
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
})

// 2. Hàm kiểm tra kết nối tới Database khi Server khởi động
export const connectDB = async (): Promise<void> => {
    try {
        // Thực thi câu lệnh SQL thử nghiệm để kiểm tra trạng thái hoạt động
        const res = await pool.query('SELECT NOW()')
        console.log(`✅ [Database]: PostgreSQL kết nối thành công! Giờ máy chủ DB: ${res.rows[0].now}`)
    } catch (error) {
        console.log('❌ [Database Error]: Kết nối PostgreSQL thất bại!', error)
        process.exit(1)
    }
}

// 3. Export pool để các Controller tái sử dụng thực thi truy vấn SQL
export default pool;