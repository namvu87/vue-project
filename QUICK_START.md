# 🚀 QUICK START - Chạy hệ thống ngay

## ✅ ĐÃ FIX CÁC LỖI

1. ✅ Fix lỗi ETARGET (package không tồn tại)
2. ✅ Fix lỗi MODULE_NOT_FOUND (sai tên import plugin)

**Đã sửa:** `package.json` và `vite.config.js`

## 📋 Copy & Paste các lệnh sau vào terminal:

### Bước 1: Vào thư mục dự án
```bash
cd /home/namvc/Public/palee-frontend
```

### Bước 2: Xóa node_modules cũ (nếu có)
```bash
rm -rf node_modules package-lock.json
```

### Bước 3: Cài đặt dependencies mới
```bash
npm install
```

### Bước 4: Fix vulnerabilities (tùy chọn)
```bash
npm audit fix
```

### Bước 5: Chạy development server
```bash
npm run dev
```

### Bước 6: Mở browser
Truy cập: **http://localhost:3000**

---

## ✅ Kết quả mong đợi:
Bạn sẽ thấy trang Home với:
- Title: "Palee Management System"
- Button counter demo
- Background gradient màu tím/xanh

---

## ❌ Nếu vẫn gặp lỗi:

### Lỗi: Port 3000 đã được sử dụng
```bash
# Sửa port trong vite.config.js hoặc kill process
lsof -ti:3000 | xargs kill -9
```

### Lỗi: Cannot find module
```bash
# Xóa và cài lại
rm -rf node_modules package-lock.json
npm install
```

### Lỗi: Permission denied
```bash
# Kiểm tra quyền folder
sudo chown -R namvc:namvc /home/namvc/Public/palee-frontend
```

---

## 📞 Hỗ trợ thêm
Xem file `SETUP.md` hoặc `README.md` để biết chi tiết.

