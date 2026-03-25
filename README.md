# Inventory Management System

API Quản Lý Kho Hàng với Node.js, Express và MongoDB

## 📋 Yêu Cầu

- Node.js (v14.0.0 trở lên)
- MongoDB (cục bộ hoặc Atlas)
- Postman (để test API)

## 🚀 Cài Đặt

### 1. Cài Đặt Dependencies
```bash
npm install
```

### 2. Cấu Hình MongoDB
Chỉnh sửa file `.env`:
```
MONGODB_URI=mongodb://localhost:27017/inventory_db
PORT=5000
```

### 3. Chạy Server
```bash
# Chế độ phát triển (dev mode)
npm run dev

# Hoặc chạy bình thường
npm start
```

Server sẽ chạy tại: `http://localhost:5000`

## 📚 API Endpoints

### 1. **Tạo Sản Phẩm (Auto-create Inventory)**
**POST** `/api/products`

Request body:
```json
{
  "name": "Laptop Dell",
  "description": "Dell XPS 13",
  "price": 1200,
  "sku": "DELL-XPS-01"
}
```

Response:
```json
{
  "success": true,
  "message": "Product created successfully with inventory",
  "data": {
    "product": {...},
    "inventory": {...}
  }
}
```

---

### 2. **Lấy Tất Cả Inventory**
**GET** `/api/inventories`

Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "product": {product info},
      "stock": 100,
      "reserved": 5,
      "soldCount": 10
    }
  ]
}
```

---

### 3. **Lấy Inventory theo ID (Join Product)**
**GET** `/api/inventories/{id}`

Response:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "product": {product info},
    "stock": 100,
    "reserved": 5,
    "soldCount": 10
  }
}
```

---

### 4. **Tăng Kho (Add Stock)**
**POST** `/api/add-stock`

Request body:
```json
{
  "product": "product_id_here",
  "quantity": 50
}
```

Response:
```json
{
  "success": true,
  "message": "Stock increased by 50",
  "data": {inventory data}
}
```

---

### 5. **Giảm Kho (Remove Stock)**
**POST** `/api/remove-stock`

Request body:
```json
{
  "product": "product_id_here",
  "quantity": 10
}
```

Yêu cầu: `stock >= quantity`

Response:
```json
{
  "success": true,
  "message": "Stock decreased by 10",
  "data": {inventory data}
}
```

---

### 6. **Đặt Hàng (Reservation)**
**POST** `/api/reservation`

Request body:
```json
{
  "product": "product_id_here",
  "quantity": 5
}
```

Quá trình:
- Giảm `stock` đi 5
- Tăng `reserved` thêm 5

Response:
```json
{
  "success": true,
  "message": "Reserved 5 items",
  "data": {inventory data}
}
```

---

### 7. **Xác Nhận Bán (Sold)**
**POST** `/api/sold`

Request body:
```json
{
  "product": "product_id_here",
  "quantity": 3
}
```

Quá trình:
- Giảm `reserved` đi 3
- Tăng `soldCount` thêm 3

Response:
```json
{
  "success": true,
  "message": "Sold 3 items",
  "data": {inventory data}
}
```

---

## 💾 Cấu Trúc Project

```
inventory-management/
├── models/
│   ├── Product.js          # Schema sản phẩm
│   └── Inventory.js        # Schema kho hàng
├── controllers/
│   └── inventoryController.js  # Logic xử lý
├── routes/
│   └── inventoryRoutes.js  # Định nghĩa routes
├── server.js               # Entry point
├── package.json            # Dependencies
├── .env                    # Biến môi trường
└── Postman_Collection.json # Collection để test
```

## 🔄 Git Workflow

### Khởi tạo Git
```bash
git init
git add .
git commit -m "Initial commit: Inventory management system"
```

### Các commit chính
```bash
git commit -m "Create Product and Inventory models"
git commit -m "Add inventory management endpoints"
git commit -m "Add validation and error handling"
```

## 📝 Test với Postman

1. Mở Postman
2. Nhập `Postman_Collection.json` vào workspace
3. Hoặc tạo request thủ công theo các endpoint ở trên
4. Replace `product_id_here` bằng ObjectID từ response

## 🧪 Ví Dụ Workflow Đầy Đủ

```
1. POST /api/products → Tạo sản phẩm (Inventory tự động được tạo)
   Kết quả: product_id = "123abc"

2. POST /api/add-stock 
   {product: "123abc", quantity: 100}
   → stock = 100

3. POST /api/reservation 
   {product: "123abc", quantity: 5}
   → stock = 95, reserved = 5

4. POST /api/sold 
   {product: "123abc", quantity: 3}
   → reserved = 2, soldCount = 3

5. GET /api/inventories/inventory_id
   → Xem thông tin kho
```

## ⚙️ Biến Môi Trường

| Biến | Mô Tả | Mặc Định |
|------|-------|---------|
| `MONGODB_URI` | Đường dẫn MongoDB | mongodb://localhost:27017/inventory_db |
| `PORT` | Cổng server | 5000 |
| `NODE_ENV` | Môi trường chạy | development |

## 🛠️ Troubleshooting

**Lỗi: Cannot connect to MongoDB**
- Đảm bảo MongoDB đang chạy
- Kiểm tra chuỗi kết nối trong `.env`

**Lỗi: Port 5000 đã được sử dụng**
- Thay đổi PORT trong file `.env`
- Hoặc kill process trên port 5000

## 📖 Công Nghệ Sử Dụng

- **Node.js** - Runtime JavaScript
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-Origin Resource Sharing
- **Dotenv** - Environment configuration

---

**Tác giả:** Homework Assignment  
**Phiên bản:** 1.0.0
