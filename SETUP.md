# Hướng dẫn Setup và Fix Issues

## Vấn đề khi chạy `npm i`

Sau khi chạy `npm i`, bạn thấy:
- ✅ Packages cài đặt thành công (39 packages)
- ⚠️ Cảnh báo: Vue 2 đã EOL (End of Life)
- ⚠️ 6 vulnerabilities (3 low, 3 moderate)
- ❌ **Lỗi ETARGET**: No matching version found for @vue/composition-api@^1.7.3

## ✅ ĐÃ FIX CÁC LỖI

1. ✅ Đã fix lỗi `ETARGET` - Loại bỏ dependency không cần thiết
2. ✅ Đã fix lỗi `Cannot find package 'vite-plugin-vue2'` - Sửa import trong vite.config.js
3. ✅ Đã fix lỗi `does not provide an export named 'createVuePlugin'` - Đổi sang default export
4. ✅ Đã fix lỗi optional chaining - Sửa code trong src/main.js

**Files đã được sửa:**
- `package.json` - Loại bỏ @vue/composition-api
- `vite.config.js` - Sửa import và export name đúng (vuePlugin as default)
- `src/main.js` - Sửa optional chaining (?.) thành if statement

Bây giờ bạn có thể chạy lại:

## Các bước chạy hệ thống

### 1. Xóa node_modules và package-lock.json (nếu có)

```bash
cd /home/namvc/Public/palee-frontend
rm -rf node_modules package-lock.json
```

### 2. Cài đặt lại dependencies (đã fix)

```bash
npm install
```

### 3. Fix vulnerabilities (tùy chọn)

```bash
cd /home/namvc/Public/palee-frontend
npm audit fix
```

Nếu vẫn còn vulnerabilities, chạy:
```bash
npm audit fix --force
```

### 2. Chạy development server

Sau khi fix xong, chạy:

```bash
npm run dev
```

Ứng dụng sẽ chạy tại: http://localhost:3000

### 3. Nếu gặp lỗi khi chạy `npm run dev`

Có thể do thiếu dependencies hoặc version conflict. Thử:

```bash
# Xóa node_modules và package-lock.json
rm -rf node_modules package-lock.json

# Cài lại dependencies
npm install

# Chạy lại dev server
npm run dev
```

## Lưu ý về Vue 2 EOL

Vue 2 đã End of Life. Đây là economia cho một dự án base trắng. Để migrate lên Vue 3, hãy xem:
- [Vue 3 Migration Guide](https://vuejs.org/guide/extras/migration-build.html)

## Troubleshooting

### Lỗi: Cannot find module '@vitejs/plugin-vue2'

```bash
npm install --save-dev @vitejs/plugin-vue2
```

### Lỗi: Cannot find module 'vue-template-compiler'

```bash
npm install --save-dev vue-template-compiler
```

### Port 3000 đã được sử dụng

Sửa trong `vite.config.js`:
```javascript
server: {
  port: 3001,  // Đổi sang port khác
  host: true
}
```

## Test hệ thống

Sau khi chạy `npm run dev`, mở browser và truy cập:
- http://localhost:3000

Bạn sẽ thấy trang Home với:
- Title: "Palee Management System"
- Subtitle: "Chào mừng đến với dự án mới"
- Button counter demo

