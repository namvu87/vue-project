# Quick Start Guide

## 🚀 Bắt đầu nhanh trong 5 phút

### 1. Cài đặt dependencies

```bash
cd /home/namvc/Public/palee-frontend
npm install
```

### 2. Cấu hình môi trường

File `.env` đã được tạo sẵn với cấu hình mặc định:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_APP_ENV=local
VITE_API_VERSION=v1
VITE_APP_TITLE=Palee Management System
```

**Chỉ cần sửa** nếu backend của bạn chạy trên port khác hoặc domain khác.

### 3. Chạy ứng dụng

#### Terminal 1: Laravel Backend
```bash
cd /home/namvc/Public/palee-master/ui
php artisan serve
# Backend sẽ chạy tại http://localhost:8000
```

#### Terminal 2: Vue Frontend
```bash
cd /home/namvc/Public/palee-frontend
npm run dev
# Frontend sẽ chạy tại http://localhost:3000
```

### 4. Truy cập ứng dụng

Mở trình duyệt và truy cập: **http://localhost:3000**

## ✅ Kiểm tra

1. ✅ Trang web load thành công
2. ✅ API calls hoạt động (check Network tab trong DevTools)
3. ✅ Authentication hoạt động
4. ✅ Routing hoạt động đúng

## 🔧 Troubleshooting

### Lỗi: Cannot find module
```bash
# Xóa và cài đặt lại
rm -rf node_modules package-lock.json
npm install
```

### Lỗi: Connection refused / CORS
```bash
# Kiểm tra Laravel backend có chạy không
php artisan serve

# Kiểm tra file .env có đúng không
cat .env
```

### Lỗi: Port already in use
```bash
# Vite đang chạy trên port 3000
# Sửa port trong vite.config.js nếu cần
```

## 📝 Next Steps

Sau khi chạy thành công, bạn có thể:

1. **Build production**: `npm run build`
2. **Deploy**: Xem README.md phần Deployment
3. **Customize**: Sửa code trong thư mục `src/`

## 🆘 Cần giúp?

- Đọc **README.md** để biết thêm chi tiết
- Đọc **MIGRATION.md** để hiểu về các thay đổi
- Check console logs trong DevTools

---

**Happy coding! 🎉**
