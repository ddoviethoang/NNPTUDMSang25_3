# 📊 HƯỚNG DẪN TEST CHI TIẾT - POSTMAN

## 📋 YÊU CẦU BÀI TẬP & CHI TIẾT TEST

### Model Inventory Yêu Cầu:
```
- product: ObjectID, ref: Product, required, unique
- stock: number, min 0
- reserved: number, min 0
- soldCount: number, min 0
```

### Các Chức Năng Yêu Cầu:
1. ✅ **Tạo Product → Tự động tạo Inventory**
2. ✅ **Get all inventories** (join với Product)
3. ✅ **Get inventory by ID** (join với Product)
4. ✅ **Add_stock** - {product, quantity} tăng stock
5. ✅ **Remove_stock** - {product, quantity} giảm stock
6. ✅ **Reservation** - {product, quantity} giảm stock + tăng reserved
7. ✅ **Sold** - {product, quantity} giảm reserved + tăng soldCount

---

## 🚀 CÁCH CHẠY SERVER

### 1. Cài Đặt Dependencies
```bash
npm install
```

### 2. Khởi Động MongoDB
**Windows:**
```bash
# Nếu đã cài MongoDB
mongodb.exe
# Hoặc khởi động service MongoDB nếu đã tạo
```

**Hoặc sử dụng MongoDB Atlas (Cloud):**
- Cập nhật URL trong `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory_db
```

### 3. Chạy Server
```bash
npm start
# Hoặc npm run dev (với nodemon)
```

**Kết quả:**
```
✅ Server is running on port 5000
✅ MongoDB connected successfully
```

---

## 📝 HƯỚNG DẪN TEST TỪNG ENDPOINT

### **BASE URL:** `http://localhost:5000/api`

---

## 1️⃣ TEST: TẠO PRODUCT (Tự động tạo Inventory)

**YÊU CẦU:** Mỗi khi tạo product thì sẽ tạo 1 inventory tương ứng

### Step 1: Tạo Product mới

**📌 Request:**
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/products`
- **Content-Type:** `application/json`

**Request Body:**
```json
{
  "name": "Laptop Dell XPS 13",
  "description": "High performance laptop",
  "price": 999.99,
  "category": "Electronics"
}
```

**✅ Expected Response (Status: 201):**
```json
{
  "success": true,
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Laptop Dell XPS 13",
    "description": "High performance laptop",
    "price": 999.99,
    "category": "Electronics",
    "createdAt": "2024-03-25T10:30:00Z"
  }
}
```

**💾 SAVE Product ID:** Copy `_id` để dùng ở các test tiếp theo
```
Product ID: 507f1f77bcf86cd799439011
```

### Step 2: Kiểm tra Inventory đã được tạo tự động

**📌 Request:**
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/inventories`

**✅ Expected Response (Status: 200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "69c339625d0149238c34535f",
      "product": {
        "_id": "69c339625d0149238c34535d",
        "name": "Laptop Dell XPS 13",
        "description": "High performance laptop",
        "price": 999.99,
        "category": "Electronics",
        "sku": "SKU-LAPTOP-DELL-XPS-13-1774401890255"
      },
      "stock": 0,
      "reserved": 0,
      "soldCount": 0,
      "createdAt": "2026-03-25T01:24:50.270Z"
    }
  ]
}
```

**✅ KIỂM TRA:**
- ✅ `product._id` = Product ID vừa tạo
- ✅ `stock` = 0 (ban đầu)
- ✅ `reserved` = 0 (ban đầu)
- ✅ `soldCount` = 0 (ban đầu)
- ✅ Product có `sku` (tự động generate)

**💾 SAVE Inventory ID:** `507f1f77bcf86cd799439012`

---

## 2️⃣ TEST: GET ALL INVENTORIES (Join Product)

**YÊU CẦU:** Get all, có join với product

**📌 Request:**
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/inventories`

**✅ Expected Response (Status: 200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "69c339625d0149238c34535f",
      "product": {
        "_id": "69c339625d0149238c34535d",
        "name": "Laptop Dell XPS 13",
        "description": "High performance laptop",
        "price": 999.99,
        "category": "Electronics",
        "sku": "SKU-LAPTOP-DELL-XPS-13-1774401890255",
        "createdAt": "2026-03-25T01:24:50.255Z",
        "updatedAt": "2026-03-25T01:24:50.255Z",
        "__v": 0
      },
      "stock": 0,
      "reserved": 0,
      "soldCount": 0,
      "createdAt": "2026-03-25T01:24:50.270Z",
      "updatedAt": "2026-03-25T01:24:50.270Z",
      "__v": 0
    }
  ]
}
```

**✅ KIỂM TRA:**
- ✅ Danh sách inventories được trả về
- ✅ Mỗi inventory có **product object** được join đầy đủ thông tin
- ✅ Các trường `stock`, `reserved`, `soldCount` có giá trị đúng
- ✅ Product có thêm `sku` (auto-generate) và `__v` (Mongoose version)
- ✅ Timestamps là ISO 8601 format (bình thường)

---

## 3️⃣ TEST: GET INVENTORY BY ID (Join Product)

**YÊU CẦU:** Get inventory by ID, có join với product

**📌 Request:**
- **Method:** `GET`
- **URL:** `http://localhost:5000/api/inventories/507f1f77bcf86cd799439012`

**✅ Expected Response (Status: 200):**
```json
{
  "success": true,
  "data": {
    "_id": "69c339625d0149238c34535f",
    "product": {
      "_id": "69c339625d0149238c34535d",
      "name": "Laptop Dell XPS 13",
      "description": "High performance laptop",
      "price": 999.99,
      "category": "Electronics",
      "sku": "SKU-LAPTOP-DELL-XPS-13-1774401890255",
      "createdAt": "2026-03-25T01:24:50.255Z",
      "updatedAt": "2026-03-25T01:24:50.255Z",
      "__v": 0
    },
    "stock": 0,
    "reserved": 0,
    "soldCount": 0,
    "createdAt": "2026-03-25T01:24:50.270Z",
    "updatedAt": "2026-03-25T01:24:50.270Z",
    "__v": 0
  }
}
```

**✅ KIỂM TRA:**
- ✅ Lấy được inventory theo ID
- ✅ Product được join đầy đủ thông tin (có sku, timestamps)

---

## 4️⃣ TEST: ADD STOCK (Tăng Stock)

**YÊU CẦU:** Add_stock {product, quantity} - tăng stock tương ứng với quantity

**📌 Request:**
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/inventories/add-stock` ✅ (Note: `/inventories/add-stock`)
- **Content-Type:** `application/json`

**Request Body:**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 50
}
```

**✅ Expected Response (Status: 200):**
```json
{
  "success": true,
  "message": "Stock added successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "product": "507f1f77bcf86cd799439011",
    "stock": 50,
    "reserved": 0,
    "soldCount": 0,
    "updatedAt": "2024-03-25T10:35:00Z"
  }
}
```

**✅ KIỂM TRA:**
- `stock` tăng từ 0 → 50
- `reserved` vẫn là 0
- `soldCount` vẫn là 0

### Test Add Stock Thêm Lần Nữa

**Request Body:**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 30
}
```

**✅ Expected Response:**
```json
{
  "success": true,
  "message": "Stock added successfully",
  "data": {
    "stock": 80,
    "reserved": 0,
    "soldCount": 0
  }
}
```

**✅ KIỂM TRA:**
- `stock` tăng từ 50 → 80 (50 + 30)

---

## 5️⃣ TEST: REMOVE STOCK (Giảm Stock)

**YÊU CẦU:** Remove_stock {product, quantity} - giảm stock tương ứng với quantity

**📌 Request:**
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/inventories/remove-stock` ✅ (Note: `/inventories/remove-stock`)
- **Content-Type:** `application/json`

**Request Body:**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 20
}
```

**✅ Expected Response (Status: 200):**
```json
{
  "success": true,
  "message": "Stock removed successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "product": "507f1f77bcf86cd799439011",
    "stock": 60,
    "reserved": 0,
    "soldCount": 0,
    "updatedAt": "2024-03-25T10:40:00Z"
  }
}
```

**✅ KIỂM TRA:**
- `stock` giảm từ 80 → 60 (80 - 20)
- `reserved` vẫn là 0
- `soldCount` vẫn là 0

### Test Lỗi: Remove Stock Quá Nhiều

**Request Body (xóa 70, nhưng chỉ có 60):**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 70
}
```

**✅ Expected Response (Status: 400):**
```json
{
  "success": false,
  "message": "Insufficient stock. Available: 60, Requested: 70"
}
```

**✅ KIỂM TRA:**
- Hệ thống không cho xóa quá số lượng có sẵn

---

## 6️⃣ TEST: RESERVATION (Đặt Hàng - Giảm Stock + Tăng Reserved)

**YÊU CẦU:** Reservation {product, quantity} - giảm stock + tăng reserved tương ứng với quantity

**Trạng Thái Hiện Tại:**
- `stock` = 60
- `reserved` = 0

**📌 Request:**
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/inventories/reservation` ✅ (Note: `/inventories/reservation`)
- **Content-Type:** `application/json`

**Request Body:**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 15
}
```

**✅ Expected Response (Status: 200):**
```json
{
  "success": true,
  "message": "Reservation successful",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "product": "507f1f77bcf86cd799439011",
    "stock": 45,
    "reserved": 15,
    "soldCount": 0,
    "updatedAt": "2024-03-25T10:45:00Z"
  }
}
```

**✅ KIỂM TRA:**
- `stock` giảm từ 60 → 45 (60 - 15)
- `reserved` tăng từ 0 → 15 (0 + 15)
- `soldCount` vẫn là 0

### Test Reservation Thêm Lần Nữa

**Request Body:**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 10
}
```

**✅ Expected Response:**
```json
{
  "success": true,
  "message": "Reservation successful",
  "data": {
    "stock": 35,
    "reserved": 25,
    "soldCount": 0
  }
}
```

**✅ KIỂM TRA:**
- `stock` giảm từ 45 → 35 (45 - 10)
- `reserved` tăng từ 15 → 25 (15 + 10)

### Test Lỗi: Reservation Quá Stock

**Request Body (đặt 50, nhưng chỉ có 35):**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 50
}
```

**✅ Expected Response (Status: 400):**
```json
{
  "success": false,
  "message": "Insufficient stock. Available: 35, Requested: 50"
}
```

---

## 7️⃣ TEST: SOLD (Xác Nhận Bán - Giảm Reserved + Tăng SoldCount)

**YÊU CẦU:** Sold {product, quantity} - giảm reserved + tăng soldCount tương ứng với quantity

**Trạng Thái Hiện Tại:**
- `stock` = 35
- `reserved` = 25
- `soldCount` = 0

**📌 Request:**
- **Method:** `POST`
- **URL:** `http://localhost:5000/api/inventories/sold` ✅ (Note: `/inventories/sold`)
- **Content-Type:** `application/json`

**Request Body:**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 10
}
```

**✅ Expected Response (Status: 200):**
```json
{
  "success": true,
  "message": "Sale recorded successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "product": "507f1f77bcf86cd799439011",
    "stock": 35,
    "reserved": 15,
    "soldCount": 10,
    "updatedAt": "2024-03-25T10:50:00Z"
  }
}
```

**✅ KIỂM TRA:**
- `stock` vẫn là 35 (không thay đổi)
- `reserved` giảm từ 25 → 15 (25 - 10)
- `soldCount` tăng từ 0 → 10 (0 + 10)

### Test Sold Thêm Lần Nữa

**Request Body:**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 5
}
```

**✅ Expected Response:**
```json
{
  "success": true,
  "message": "Sale recorded successfully",
  "data": {
    "stock": 35,
    "reserved": 10,
    "soldCount": 15
  }
}
```

**✅ KIỂM TRA:**
- `stock` vẫn là 35
- `reserved` giảm từ 15 → 10 (15 - 5)
- `soldCount` tăng từ 10 → 15 (10 + 5)

### Test Lỗi: Sold Quá Reserved

**Request Body (bán 20, nhưng chỉ có 10 reserved):**
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 20
}
```

**✅ Expected Response (Status: 400):**
```json
{
  "success": true,
  "message": "Insufficient reserved quantity. Available: 10, Requested: 20"
}
```

---

## 📊 BẢNG TÓM TẮT TRẠNG THÁI SAU TOÀN BỘ TEST

| Bước | Hành Động | Stock | Reserved | SoldCount | Yêu Cầu ✅ |
|------|----------|-------|----------|-----------|-----------|
| 1 | Tạo Product + Inventory | 0 | 0 | 0 | ✅ Tự động tạo |
| 2 | Get All | 0 | 0 | 0 | ✅ Join Product |
| 3 | Get By ID | 0 | 0 | 0 | ✅ Join Product |
| 4 | Add Stock (+50) | 50 | 0 | 0 | ✅ Tăng Stock |
| 4b | Add Stock (+30) | 80 | 0 | 0 | ✅ Tăng Stock |
| 5 | Remove Stock (-20) | 60 | 0 | 0 | ✅ Giảm Stock |
| 6 | Reservation (+15) | 45 | 15 | 0 | ✅ Giảm + Tăng |
| 6b | Reservation (+10) | 35 | 25 | 0 | ✅ Giảm + Tăng |
| 7 | Sold (+10) | 35 | 15 | 10 | ✅ Giảm Reserved |
| 7b | Sold (+5) | 35 | 10 | 15 | ✅ Tăng SoldCount |

---

## ❌ CÁC TEST LỖI ĐỂ KIỂM TRA VALIDATION

### 1. Add Stock với Product không tồn tại
```json
{
  "product": "000000000000000000000000",
  "quantity": 10
}
```
**→ Expected:** Error 404 - Product not found

### 2. Remove Stock quá số lượng có sẵn
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 999
}
```
**→ Expected:** Error 400 - Insufficient stock

### 3. Reservation với số lượng âm
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": -5
}
```
**→ Expected:** Error 400 - Invalid quantity

### 4. Sold quá số lượng reserved
```json
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 999
}
```
**→ Expected:** Error 400 - Insufficient reserved quantity

---

## 💾 HƯỚNG DẪN IMPORT POSTMAN COLLECTION

Nếu bạn muốn có tất cả request được cấu hình sẵn:

**Bước 1:** Mở Postman
**Bước 2:** Chọn **File** → **Import**
**Bước 3:** Chọn file `Postman_Collection.json` trong project
**Bước 4:** Tất cả endpoint sẽ được import sẵn

---

## 🎯 CHECKLIST TEST HOÀN CHỈNH

- [ ] ✅ Tạo Product → Tự động tạo Inventory
- [ ] ✅ Get All Inventories (có join Product)
- [ ] ✅ Get Inventory by ID (có join Product)
- [ ] ✅ Add Stock lần 1 (50)
- [ ] ✅ Add Stock lần 2 (+30 = 80)
- [ ] ✅ Remove Stock (-20 = 60)
- [ ] ✅ Reservation lần 1 (stock: 60→45, reserved: 0→15)
- [ ] ✅ Reservation lần 2 (stock: 45→35, reserved: 15→25)
- [ ] ✅ Sold lần 1 (reserved: 25→15, soldCount: 0→10)
- [ ] ✅ Sold lần 2 (reserved: 15→10, soldCount: 10→15)
- [ ] ✅ Kiểm tra lỗi: Remove Stock quá số lượng
- [ ] ✅ Kiểm tra lỗi: Reservation quá stock
- [ ] ✅ Kiểm tra lỗi: Sold quá reserved

---

## 📞 GHI CHÚ QUAN TRỌNG

1. **Thứ tự test:** Phải test theo thứ tự từ trên xuống vì test sau phụ thuộc vào trạng thái của test trước
2. **Lưu ID:** Luôn lưu Product ID và Inventory ID để dùng ở các request tiếp theo
3. **Content-Type:** Tất cả POST request phải có `Content-Type: application/json`
4. **Error Response:** Kiểm tra thông báo lỗi để đảm bảo validation hoạt động đúng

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

**Endpoint:** `POST /api/inventories/add-stock` ✅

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

**Endpoint:** `POST /api/inventories/add-stock` ✅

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

**Endpoint:** `POST /api/inventories/remove-stock` ✅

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

**Endpoint:** `POST /api/inventories/remove-stock` ✅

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

**Endpoint:** `POST /api/inventories/reservation` ✅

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

**Endpoint:** `POST /api/inventories/reservation` ✅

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

**Endpoint:** `POST /api/inventories/sold` ✅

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

**Endpoint:** `POST /api/inventories/sold` ✅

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

**Endpoint:** `POST /api/inventories/add-stock` ✅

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

