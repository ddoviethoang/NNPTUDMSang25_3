# 📊 Inventory Management System - Hướng Dẫn Test & Tài Liệu

## I. GIỚI THIỆU HỆ THỐNG

### Mục Đích
Xây dựng hệ thống quản lý kho hàng với các chức năng:
- Tạo sản phẩm (tự động tạo inventory)
- Quản lý tồn kho (thêm, xóa stock)
- Đặt hàng (reservation)
- Xác nhận bán (sold)

### Công Nghệ
- **Backend:** Node.js + Express
- **Database:** MongoDB
- **ORM:** Mongoose
- **API Testing:** Postman

---

## II. CỘNG TRỢ KỸ THUẬT

### Cửa Sổ Lỗi MongoDB
```
Nếu gặp lỗi: MongooseError - Cannot connect
→ Kiểm tra:
  1. MongoDB có khởi động không?
  2. URI trong .env có đúng không?
  3. Chuỗi kết nối: mongodb://localhost:27017/inventory_db
```

### Kiểm tra Port
```bash
# Nếu cổng 5000 đang bận
netstat -ano | findstr :5000
taskkill /PID <PID> /F
# Hoặc thay đổi PORT trong .env
```

---

## III. HƯỚNG DẪN TEST POSTMAN

### Bước 1: Nhập Collection

1. Mở Postman
2. **Workspace** → **Import**
3. Chọn file `Postman_Collection.json`
4. Hoặc tạo thủ công theo mô tả dưới

### Bước 2: Chuẩn Bị Dữ Liệu

#### Biến môi trường Postman:
- `base_url` = `http://localhost:5000/api`
- `product_id` = (sẽ lấy từ response)

---

## IV. CHI TIẾT CÁC TEST CASE

### 📌 TEST CASE 1: Tạo Sản Phẩm

**Endpoint:** `POST /api/products`

**Request:**
```json
{
  "name": "Laptop Dell XPS 13",
  "description": "Máy tính xách tay cao cấp",
  "price": 1200,
  "sku": "DELL-XPS-001"
}
```

**Expected Response:** `201 Created`
```json
{
  "success": true,
  "message": "Product created successfully with inventory",
  "data": {
    "product": {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "name": "Laptop Dell XPS 13",
      "description": "Máy tính xách tay cao cấp",
      "price": 1200,
      "sku": "DELL-XPS-001"
    },
    "inventory": {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
      "product": "65a1b2c3d4e5f6g7h8i9j0k1",
      "stock": 0,
      "reserved": 0,
      "soldCount": 0
    }
  }
}
```

**Ghi chú:** Lưu lại `product._id` để dùng cho các test tiếp theo.

---

### 📌 TEST CASE 2: Tạo Sản Phẩm Thứ 2

**Endpoint:** `POST /api/products`

**Request:**
```json
{
  "name": "iPhone 15 Pro",
  "description": "Điện thoại thông minh",
  "price": 999,
  "sku": "IPHONE-15-001"
}
```

**Expected Response:** `201 Created`  
(Tương tự như trên, lưu lại product_id)

---

### 📌 TEST CASE 3: Lấy Tất Cả Inventory

**Endpoint:** `GET /api/inventories`

**Request:** (Không có body)

**Expected Response:** `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
      "product": {
        "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
        "name": "Laptop Dell XPS 13",
        "price": 1200,
        "sku": "DELL-XPS-001"
      },
      "stock": 0,
      "reserved": 0,
      "soldCount": 0
    },
    {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k3",
      "product": {
        "_id": "65a1b2c3d4e5f6g7h8i9j0k4",
        "name": "iPhone 15 Pro",
        "price": 999,
        "sku": "IPHONE-15-001"
      },
      "stock": 0,
      "reserved": 0,
      "soldCount": 0
    }
  ]
}
```

---

### 📌 TEST CASE 4: Lấy Inventory Theo ID

**Endpoint:** `GET /api/inventories/{inventory_id}`  
(Thay `{inventory_id}` bằng ID từ test case 3)

**Request:** (Không có body)

**Expected Response:** `200 OK`
```json
{
  "success": true,
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
    "product": {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "name": "Laptop Dell XPS 13",
      "description": "Máy tính xách tay cao cấp",
      "price": 1200,
      "sku": "DELL-XPS-001",
      "createdAt": "2025-01-15T10:20:30.000Z"
    },
    "stock": 0,
    "reserved": 0,
    "soldCount": 0,
    "createdAt": "2025-01-15T10:20:30.000Z",
    "updatedAt": "2025-01-15T10:20:30.000Z"
  }
}
```

---

### 📌 TEST CASE 5: Thêm Kho (Add Stock)

**Endpoint:** `POST /api/add-stock`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h8i9j0k1",
  "quantity": 100
}
```

**Expected Response:** `200 OK`
```json
{
  "success": true,
  "message": "Stock increased by 100",
  "data": {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
    "product": {
      "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
      "name": "Laptop Dell XPS 13",
      "price": 1200
    },
    "stock": 100,
    "reserved": 0,
    "soldCount": 0
  }
}
```

**Ghi chú:** `stock` tăng lên 100

---

### 📌 TEST CASE 6: Thêm Kho Sản Phẩm 2

**Endpoint:** `POST /api/add-stock`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h8i9j0k4",
  "quantity": 250
}
```

**Expected Response:** `200 OK`  
(stock của sản phẩm 2 = 250)

---

### 📌 TEST CASE 7: Giảm Kho (Remove Stock)

**Endpoint:** `POST /api/remove-stock`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h8i9j0k1",
  "quantity": 20
}
```

**Expected Response:** `200 OK`
```json
{
  "success": true,
  "message": "Stock decreased by 20",
  "data": {
    "stock": 80,
    "reserved": 0,
    "soldCount": 0
  }
}
```

**Ghi chú:** `stock` giảm xuống 80 (từ 100)

---

### 📌 TEST CASE 8: Lỗi - Giảm Kho Vượt Quá Stock

**Endpoint:** `POST /api/remove-stock`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h8i9j0k1",
  "quantity": 500
}
```

**Expected Response:** `400 Bad Request`
```json
{
  "success": false,
  "message": "Insufficient stock. Available: 80, Requested: 500"
}
```

---

### 📌 TEST CASE 9: Đặt Hàng (Reservation)

**Endpoint:** `POST /api/reservation`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h8i9j0k1",
  "quantity": 30
}
```

**Expected Response:** `200 OK`
```json
{
  "success": true,
  "message": "Reserved 30 items",
  "data": {
    "stock": 50,
    "reserved": 30,
    "soldCount": 0
  }
}
```

**Ghi chú:**
- `stock` giảm: 80 → 50
- `reserved` tăng: 0 → 30

---

### 📌 TEST CASE 10: Đặt Hàng Lần 2

**Endpoint:** `POST /api/reservation`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h8i9j0k1",
  "quantity": 15
}
```

**Expected Response:** `200 OK`
```json
{
  "success": true,
  "message": "Reserved 15 items",
  "data": {
    "stock": 35,
    "reserved": 45,
    "soldCount": 0
  }
}
```

**Ghi chú:**
- `stock` giảm: 50 → 35
- `reserved` tăng: 30 → 45

---

### 📌 TEST CASE 11: Xác Nhận Bán (Sold)

**Endpoint:** `POST /api/sold`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h8i9j0k1",
  "quantity": 20
}
```

**Expected Response:** `200 OK`
```json
{
  "success": true,
  "message": "Sold 20 items",
  "data": {
    "stock": 35,
    "reserved": 25,
    "soldCount": 20
  }
}
```

**Ghi chú:**
- `reserved` giảm: 45 → 25
- `soldCount` tăng: 0 → 20

---

### 📌 TEST CASE 12: Xác Nhận Bán Lần 2

**Endpoint:** `POST /api/sold`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h8i9j0k1",
  "quantity": 10
}
```

**Expected Response:** `200 OK`
```json
{
  "success": true,
  "message": "Sold 10 items",
  "data": {
    "stock": 35,
    "reserved": 15,
    "soldCount": 30
  }
}
```

**Ghi chú:**
- `reserved` giảm: 25 → 15
- `soldCount` tăng: 20 → 30

---

### 📌 TEST CASE 13: Lỗi - Xác Nhận Bán Vượt Quá Reserved

**Endpoint:** `POST /api/sold`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h8i9j0k1",
  "quantity": 100
}
```

**Expected Response:** `400 Bad Request`
```json
{
  "success": false,
  "message": "Insufficient reserved items. Available: 15, Requested: 100"
}
```

---

### 📌 TEST CASE 14: Lỗi - Product Không Tồn Tại

**Endpoint:** `POST /api/add-stock`

**Request:**
```json
{
  "product": "65a1b2c3d4e5f6g7h999999k1",
  "quantity": 50
}
```

**Expected Response:** `404 Not Found`
```json
{
  "success": false,
  "message": "Product not found"
}
```

---

### 📌 TEST CASE 15: Kiểm Tra Final State

**Endpoint:** `GET /api/inventories`

**Expected Response:** `200 OK`

**Kết Quả Cuối Cùng:**
```json
{
  "success": true,
  "data": [
    {
      "product": "Laptop Dell XPS 13",
      "stock": 35,
      "reserved": 15,
      "soldCount": 30
    },
    {
      "product": "iPhone 15 Pro",
      "stock": 250,
      "reserved": 0,
      "soldCount": 0
    }
  ]
}
```

---

## V. KÊ KHAI LUỒNG HOẠT ĐỘNG

### 📈 Diagram Trạng Thái Inventory

```
┌─────────────────────────────────────────────┐
│          Ban đầu                             │
│  stock: 0, reserved: 0, soldCount: 0       │
└────────────────┬────────────────────────────┘
                 │
                 ↓ Add Stock (100)
         ┌───────────────┐
         │ stock: 100    │
         └───────┬───────┘
                 │
                 ↓ Reservation (30)
         ┌───────────────────┐
         │ stock: 70         │
         │ reserved: 30      │
         └────────┬──────────┘
                  │
                  ↓ Sold (20)
         ┌──────────────────────┐
         │ stock: 70            │
         │ reserved: 10         │
         │ soldCount: 20        │
         └──────────────────────┘
```

---

## VI. KIỂM TRA GIT

### View Git Log:
```bash
git log --oneline
# Output:
# 9e76ed4 Initial commit: Inventory management system with Node.js, Express, MongoDB
```

### View File Changes:
```bash
git diff HEAD~1
```

### View Project Status:
```bash
git status
# On branch master
# nothing to commit, working tree clean
```

---

## VII. TÓMI LẠI CHỨC NĂNG

| Chức Năng | Endpoint | Phương Thức | Mục Đích |
|-----------|----------|------------|---------|
| Tạo Sản Phẩm | `/products` | POST | Tạo sản phẩm + Inventory tự động |
| Lấy Tất Cả | `/inventories` | GET | Lấy danh sách inventory |
| Lấy Chi Tiết | `/inventories/:id` | GET | Lấy thông tin inventory + sản phẩm |
| Thêm Kho | `/add-stock` | POST | Tăng stock |
| Giảm Kho | `/remove-stock` | POST | Giảm stock (phải có đủ stock) |
| Đặt Hàng | `/reservation` | POST | Giảm stock, tăng reserved |
| Xác Nhận Bán | `/sold` | POST | Giảm reserved, tăng soldCount |

---

## VIII. CÁCH CẬP NHẬT CODE

Nếu cần sửa đổi, hãy:

```bash
# 1. Thực hiện thay đổi code
# 2. Commit changes
git add .
git commit -m "Fix bug / Add feature"

# 3. View history
git log --oneline
```

---

## IX. KIỂM TRA KỸ NĂNG HỆ THỐNG

### Tất Cả API endpoints hoạt động:
✅ Tạo sản phẩm  
✅ Lấy tất cả inventory  
✅ Lấy inventory theo ID  
✅ Thêm kho  
✅ Giảm kho  
✅ Đặt hàng (reservation)  
✅ Xác nhận bán (sold)  

### Validation hoạt động:
✅ Ngăn giảm stock vượt quá  
✅ Ngăn xác nhận bán vượt quá reserved  
✅ Kiểm tra product tồn tại  
✅ Kiểm tra quantity > 0  

### Database hoạt động:
✅ Lưu trữ sản phẩm  
✅ Lưu trữ inventory  
✅ Join product trong response  
✅ Cập nhật dữ liệu chính xác  

---

## X. KẾT LUẬN

Hệ thống inventory management đã hoàn thiện với:
- ✅ Node.js + Express backend
- ✅ MongoDB database
- ✅ Validation logic đầy đủ
- ✅ Error handling
- ✅ Git version control
- ✅ Postman testing
- ✅ Comprehensive documentation

**Ngày hoàn thành:** 2025-01-15  
**Phiên bản:** 1.0.0  
**Status:** ✅ HOÀN THÀNH ĐẦY ĐỦ

