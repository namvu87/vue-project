# Hướng dẫn Migration - Tách Frontend từ Laravel

## Tổng quan

Tài liệu này mô tả cách tách frontend Vue.js từ dự án Laravel monolith thành một ứng dụng độc lập sử dụng Vite.

## Cấu trúc cũ (Laravel Monolith)

```
palee-master/ui/
├── app/                        # Laravel backend
├── resources/
│   ├── views/
│   │   └── app.blade.php      # Laravel blade template
│   └── vuejs/
│       ├── src/                # Vue.js source code
│       ├── package.json
│       └── webpack.mix.js      # Laravel Mix config
├── public/
│   ├── css/                    # Compiled CSS
│   └── js/                     # Compiled JS
└── routes/
    ├── web.php                 # Laravel routes
    └── api.php                 # API routes
```

## Cấu trúc mới (Frontend độc lập)

```
palee-frontend/
├── src/                        # Vue.js source code
├── public/                     # Static assets
├── dist/                       # Build output
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json
└── .env                        # Environment variables
```

## Các thay đổi chính

### 1. Build Tool

**Cũ**: Laravel Mix
```javascript
// webpack.mix.js
mix.js('src/app.js', 'public/js').vue()
mix.sass('src/assets/sass/app.scss', 'public/css')
```

**Mới**: Vite
```javascript
// vite.config.js
plugins: [createVuePlugin()],
build: {
  outDir: 'dist',
  rollupOptions: {
    output: {
      manualChunks: {...}
    }
  }
}
```

### 2. Entry Point

**Cũ**: `src/app.js` - Mount thẳng vào #app element

**Mới**: `src/main.js` - Có thêm logic xử lý loading screen

### 3. Environment Variables

**Cũ**: Laravel env() - Server-side
```php
env('APP_ENV')
```

**Mới**: Vite import.meta.env - Client-side
```javascript
import.meta.env.VITE_APP_ENV
```

**Lưu ý**: Chỉ các biến có prefix `VITE_` mới được expose ra client-side.

### 4. API Calls

**Cũ**: Trực tiếp gọi tới cùng origin (window.location.origin)

**Mới**: Có cấu hình base URL
```javascript
// .env
VITE_API_BASE_URL=http://localhost:8000

// utility.js
const baseUrl = import.meta.env.VITE_API_BASE_URL || window.location.origin
```

### 5. HTML Template

**Cũ**: `app.blade.php` - Laravel Blade template
```blade
<script src="{{ mix('js/app.js') }}"></script>
```

**Mới**: `index.html` - Plain HTML
```html
<script type="module" src="/src/main.js"></script>
```

### 6. Development Server

**Cũ**: 
- Laravel Artisan serve: `php artisan serve`
- Laravel Mix watch: `npm run watch`
- Chạy trên cùng port 8000

**Mới**: 
- Vite dev server: `npm run dev`
- Chạy trên port 3000
- Proxy API requests tới Laravel backend (port 8000)

```javascript
// vite.config.js
server: {
  port: 3000,
  proxy: {
    '/proxy': {
      target: 'http://localhost:8000',
      changeOrigin: true
    }
  }
}
```

## Steps để chạy ứng dụng mới

### Bước 1: Cài đặt dependencies

```bash
cd /home/namvc/Public/palee-frontend
npm install
```

### Bước 2: Cấu hình môi trường

Sửa file `.env` với URL của Laravel backend:

```env
VITE_API_BASE_URL=http://localhost:8000
```

### Bước 3: Chạy Laravel backend

Trong terminal khác:
```bash
cd /home/namvc/Public/palee-master/ui
php artisan serve
```

### Bước 4: Chạy frontend

```bash
cd /home/namvc/Public/palee-frontend
npm run dev
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

## API Integration

### Cách hoạt động

1. **Development**: 
   - Frontend chạy trên `http://localhost:3000`
   - Backend chạy trên `http://localhost:8000`
   - Vite proxy tự động forward các request `/proxy/*` và `/auth/*` tới backend

2. **Production**:
   - Frontend build thành static files trong `dist/`
   - Deploy lên web server (Nginx/Apache)
   - Cấu hình reverse proxy cho API calls

### Example API Call

```javascript
// Source code
this.$apiService.get('/proxy/account/v1/user', params)

// Development:
// -> http://localhost:3000/proxy/account/v1/user
// -> Proxied to http://localhost:8000/proxy/account/v1/user

// Production:
// -> https://yourapp.com/proxy/account/v1/user  
// -> Nginx proxies to https://api.backend.com/proxy/account/v1/user
```

## Deployment

### Development Deployment

```bash
# Build frontend
cd /home/namvc/Public/palee-frontend
npm run build

# Output sẽ ở dist/
# Deploy thư mục dist/ lên static hosting hoặc CDN
```

### Production Deployment với Nginx

Cấu hình Nginx để serve frontend và proxy API:

```nginx
server {
    listen 80;
    server_name app.yourdomain.com;
    
    # Serve frontend static files
    root /var/www/palee-frontend/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Proxy API to Laravel backend
    location /proxy/ {
        proxy_pass http://backend.yourdomain.com;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
    
    location /auth/ {
        proxy_pass http://backend.yourdomain.com;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Kiểm tra migration

### Checklist

- [ ] Code Vue.js đã được copy sang dự án mới
- [ ] Dependencies đã cài đặt thành công
- [ ] File `.env` đã được cấu hình đúng
- [ ] Dev server chạy được
- [ ] API calls hoạt động đúng
- [ ] Authentication hoạt động
- [ ] Build production thành công
- [ ] Test deploy production

### Common Issues

1. **Module not found**: 
   - Xóa `node_modules` và `package-lock.json`
   - Chạy lại `npm install`

2. **CORS errors**:
   - Kiểm tra Laravel CORS config
   - Sử dụng Vite proxy trong development

3. **API 404**:
   - Kiểm tra `VITE_API_BASE_URL` trong `.env`
   - Kiểm tra Laravel backend có chạy không

4. **Build errors**:
   - Kiểm tra Node.js version >= 14.x
   - Xem logs chi tiết trong terminal

## Benefits của việc tách frontend

1. **Độc lập**: Frontend có thể deploy riêng biệt
2. **Tốc độ**: Vite build và HMR nhanh hơn Laravel Mix
3. **Scalability**: Dễ dàng scale frontend và backend độc lập
4. **Team**: Frontend và backend team có thể làm việc độc lập
5. **Caching**: Static assets có thể cache tốt hơn
6. **CDN**: Có thể deploy frontend lên CDN

## Reverse Compatibility

Frontend500 mới hoàn toàn tương thích với backend cũ:
- Cùng API endpoints
- Cùng authentication mechanism (JWT)
- Cùng data models
- Không cần thay đổi backend

## Next Steps

1. Test toàn bộ features trong development
2. Setup CI/CD cho frontend
3. Deploy production
4. Monitor performance và fix issues
5. Consider migration to Vue 3 (optional)

---

**Ngày tạo**: 2024  
**Người thực hiện**: AI Assistant
