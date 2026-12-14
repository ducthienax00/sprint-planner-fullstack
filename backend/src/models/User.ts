import mongoose, { Document, Model, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

// 1. Định nghĩa Interface TypeScript (Khai báo kiểu dữ liệu khi lập trình)
export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
    avatar?: string;
    phone?: string;
    address?: string;
    createdAt?: Date;
    updatedAt?: Date;
    matchPassword(enteredPassword: string): Promise<boolean>;
}

// 2. Định nghĩa Mongoose Schema (Quy tắc cấu trúc bảng khi lưu vào MongoDB)
const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: [true, 'Vui lòng cung cấp họ và tên'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Vui lòng cung cấp địa chỉ email'],
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, 'Vui lòng nhập mật khẩu'],
            minlength: [6, 'Mật khẩu phải có ít nhất 6 ký tự'],
            select: true,
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user',
        },
        avatar: {
            type: String,
            default: '',
        },
        phone: {
            type: String,
            default: '',
        },
        address: {
            type: String,
            default: '',
        },
    },
    {
        timestamps: true, //Tự động tạo 2 trường createdAt và updatedAt
    }
)

// 3. Middleware Hook: Tự động băm mật khẩu trước khi lưu vào Database
userSchema.pre('save', async function () {
    //Nếu mất khẩu không bị chỉnh sửa, bỏ qua bước băm
    if (!this.isModified('password')) {
        return
    }

    //Sinh chuỗi muối (salt) độ phức tạp 10 và băm mật khẩu
    const salt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password, salt)

})


// 4. Custom Method: So khớp mật khẩu người dùng hiện tại dang nhập với mật khẩu đã băm trong DB
userSchema.methods.matchPassword = async function (enteredPassword: string): Promise<boolean> {
    return await bcrypt.compare(enteredPassword, this.password)
}


// 5. Khởi tạo Export Model User
const User: Model<IUser> = mongoose.model<IUser>('User', userSchema)
export default User