# 🔧 Tài Liệu API Chi Tiết

## Mô Tả Chung

API Quản Lý Kho Hàng hoàn chỉnh với các tính năng:
- Quản lý sản phẩm
- Quản lý tồn kho
- Đặt hàng
- Xác nhận bán

**Base URL:** `http://localhost:5000/api`

**Authentication:** Không cần (mục đích demo)

---

## 📦 Model Dữ Liệu

### Product Model
```javascript
{
  _id: ObjectId,
  name: String (required),
  description: String,
  price: Number (required, min: 0),
  sku: String (required, unique),
  createdAt: Date,
  updatedAt: Date
}
```

### Inventory Model
```javascript
{
  _id: ObjectId,
  product: ObjectId (ref: Product, required, unique),
  stock: Number (default: 0, min: 0),
  reserved: Number (default: 0, min: 0),
  soldCount: Number (default: 0, min: 0),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔌 API Endpoints Chi Tiết

### 1️⃣ Tạo Sản Phẩm Mới

**Endpoint:** `POST /products`

**Description:** Tạo sản phẩm mới. Tự động tạo inventory tương ứng với stock = 0.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "string (required)",
  "description": "string (optional)",
  "price": "number (required, > 0)",
  "sku": "string (required, unique)"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "MacBook Pro 16 inch",
    "description": "Laptop cao cấp từ Apple",
    "price": 2499,
    "sku": "MBPRO-16-001"
  }'
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully with inventory",
  "data": {
    "product": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "MacBook Pro 16 inch",
      "description": "Laptop cao cấp từ Apple",
      "price": 2499,
      "sku": "MBPRO-16-001",
      "createdAt": "2025-01-15T10:30:00.000Z",
      "updatedAt": "2025-01-15T10:30:00.000Z"
    },
    "inventory": {
      "_id": "507f1f77bcf86cd799439012",
      "product": "507f1f77bcf86cd799439011",
      "stock": 0,
      "reserved": 0,
      "soldCount": 0,
      "createdAt": "2025-01-15T10:30:00.000Z",
      "updatedAt": "2025-01-15T10:30:00.000Z"
    }
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Name, price, and SKU are required"
}
```

**Status Codes:**
| Code | Meaning |
|------|---------|
| 201 | Sản phẩm được tạo thành công |
| 400 | Dữ liệu input không hợp lệ |
| 500 | Lỗi server |

---

### 2️⃣ Lấy Tất Cả Inventory

**Endpoint:** `GET /inventories`

**Description:** Lấy danh sách tất cả inventory với thông tin sản phẩm.

**Request Headers:** (Không cần)

**Parameters:** Không có

**Example Request:**
```bash
curl -X GET http://localhost:5000/api/inventories
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "product": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "MacBook Pro 16 inch",
        "description": "Laptop cao cấp từ Apple",
        "price": 2499,
        "sku": "MBPRO-16-001"
      },
      "stock": 50,
      "reserved": 10,
      "soldCount": 5,
      "createdAt": "2025-01-15T10:30:00.000Z",
      "updatedAt": "2025-01-15T11:00:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439013",
      "product": {
        "_id": "507f1f77bcf86cd799439014",
        "name": "iPad Air",
        "price": 599,
        "sku": "IPAD-AIR-001"
      },
      "stock": 100,
      "reserved": 20,
      "soldCount": 15
    }
  ]
}
```

**Status Codes:**
| Code | Meaning |
|------|---------|
| 200 | Lấy dữ liệu thành công |
| 500 | Lỗi server |

---

### 3️⃣ Lấy Inventory Theo ID

**Endpoint:** `GET /inventories/:id`

**Description:** Lấy thông tin chi tiết inventory theo ID, kèm thông tin sản phẩm.

**Parameters:**
| Name | Type | Required | Description |
|------|------|----------|-------------|
| id | string | Yes | Inventory ID (MongoDB ObjectId) |

**Example Request:**
```bash
curl -X GET http://localhost:5000/api/inventories/507f1f77bcf86cd799439012
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "product": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "MacBook Pro 16 inch",
      "description": "Laptop cao cấp từ Apple",
      "price": 2499,
      "sku": "MBPRO-16-001",
      "createdAt": "2025-01-15T10:30:00.000Z",
      "updatedAt": "2025-01-15T10:30:00.000Z"
    },
    "stock": 50,
    "reserved": 10,
    "soldCount": 5,
    "createdAt": "2025-01-15T10:30:00.000Z",
    "updatedAt": "2025-01-15T11:00:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Inventory not found"
}
```

**Status Codes:**
| Code | Meaning |
|------|---------|
| 200 | Lấy dữ liệu thành công |
| 404 | Inventory không tìm thấy |
| 500 | Lỗi server |

---

### 4️⃣ Thêm Kho (Add Stock)

**Endpoint:** `POST /add-stock`

**Description:** Tăng lượng stock cho sản phẩm.

**Request Body:**
```json
{
  "product": "string (Product ObjectId, required)",
  "quantity": "number (required, > 0)"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/add-stock \
  -H "Content-Type: application/json" \
  -d '{
    "product": "507f1f77bcf86cd799439011",
    "quantity": 100
  }'
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Stock increased by 100",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "product": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "MacBook Pro 16 inch",
      "price": 2499
    },
    "stock": 150,
    "reserved": 10,
    "soldCount": 5,
    "updatedAt": "2025-01-15T11:10:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Product ID and positive quantity are required"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Product not found"
}
```

**Status Codes:**
| Code | Meaning |
|------|---------|
| 200 | Stock tăng thành công |
| 400 | Dữ liệu không hợp lệ |
| 404 | Product/Inventory không tìm thấy |
| 500 | Lỗi server |

---

### 5️⃣ Giảm Kho (Remove Stock)

**Endpoint:** `POST /remove-stock`

**Description:** Giảm lượng stock cho sản phẩm. Kiểm tra stock đủ trước khi giảm.

**Request Body:**
```json
{
  "product": "string (Product ObjectId, required)",
  "quantity": "number (required, > 0, <= current stock)"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/remove-stock \
  -H "Content-Type: application/json" \
  -d '{
    "product": "507f1f77bcf86cd799439011",
    "quantity": 30
  }'
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Stock decreased by 30",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "product": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "MacBook Pro 16 inch",
      "price": 2499
    },
    "stock": 120,
    "reserved": 10,
    "soldCount": 5,
    "updatedAt": "2025-01-15T11:15:00.000Z"
  }
}
```

**Error Response (400 - Insufficient Stock):**
```json
{
  "success": false,
  "message": "Insufficient stock. Available: 50, Requested: 100"
}
```

**Status Codes:**
| Code | Meaning |
|------|---------|
| 200 | Stock giảm thành công |
| 400 | Stock không đủ hoặc dữ liệu không hợp lệ |
| 404 | Product/Inventory không tìm thấy |
| 500 | Lỗi server |

---

### 6️⃣ Đặt Hàng (Reservation)

**Endpoint:** `POST /reservation`

**Description:** Đặt hàng: giảm stock, tăng reserved.

**Logic:**
- `stock -= quantity`
- `reserved += quantity`

**Request Body:**
```json
{
  "product": "string (Product ObjectId, required)",
  "quantity": "number (required, > 0, <= current stock)"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/reservation \
  -H "Content-Type: application/json" \
  -d '{
    "product": "507f1f77bcf86cd799439011",
    "quantity": 25
  }'
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Reserved 25 items",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "product": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "MacBook Pro 16 inch",
      "price": 2499
    },
    "stock": 95,
    "reserved": 35,
    "soldCount": 5,
    "updatedAt": "2025-01-15T11:20:00.000Z"
  }
}
```

**Cặn Ghi Chú:**
- Sau khi đặt hàng, stock giảm và reserved tăng
- Nếu stock không đủ, trả về lỗi 400

**Status Codes:**
| Code | Meaning |
|------|---------|
| 200 | Đặt hàng thành công |
| 400 | Stock không đủ hoặc dữ liệu không hợp lệ |
| 404 | Product/Inventory không tìm thấy |
| 500 | Lỗi server |

---

### 7️⃣ Xác Nhận Bán (Sold)

**Endpoint:** `POST /sold`

**Description:** Xác nhận bán: giảm reserved, tăng soldCount.

**Logic:**
- `reserved -= quantity`
- `soldCount += quantity`

**Request Body:**
```json
{
  "product": "string (Product ObjectId, required)",
  "quantity": "number (required, > 0, <= current reserved)"
}
```

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/sold \
  -H "Content-Type: application/json" \
  -d '{
    "product": "507f1f77bcf86cd799439011",
    "quantity": 15
  }'
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Sold 15 items",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "product": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "MacBook Pro 16 inch",
      "price": 2499
    },
    "stock": 95,
    "reserved": 20,
    "soldCount": 20,
    "updatedAt": "2025-01-15T11:25:00.000Z"
  }
}
```

**Error Response (400 - Insufficient Reserved):**
```json
{
  "success": false,
  "message": "Insufficient reserved items. Available: 20, Requested: 50"
}
```

**Status Codes:**
| Code | Meaning |
|------|---------|
| 200 | Xác nhận bán thành công |
| 400 | Reserved không đủ hoặc dữ liệu không hợp lệ |
| 404 | Product/Inventory không tìm thấy |
| 500 | Lỗi server |

---

## 📊 Quy Trình Tổng Thể

```
1. POST /products
   ↓
   Tạo Product + Inventory (stock: 0)
   
2. POST /add-stock
   ↓
   Tăng stock
   
3. POST /reservation
   ↓
   stock ↓, reserved ↑
   
4. POST /sold
   ↓
   reserved ↓, soldCount ↑
```

---

## 🔍 Validation Rules

### Add Stock
- ✅ Product phải tồn tại
- ✅ Quantity phải > 0
- ✅ Inventory phải tồn tại

### Remove Stock
- ✅ Product phải tồn tại
- ✅ Quantity phải > 0
- ✅ Stock phải >= Quantity

### Reservation
- ✅ Product phải tồn tại
- ✅ Quantity phải > 0
- ✅ Stock phải >= Quantity

### Sold
- ✅ Product phải tồn tại
- ✅ Quantity phải > 0
- ✅ Reserved phải >= Quantity

---

## 🚨 Error Codes

| Code | Message | Nguyên Nhân |
|------|---------|-----------|
| 400 | Invalid quantity | Quantity không > 0 |
| 400 | Insufficient stock | Stock < quantity |
| 400 | Insufficient reserved items | Reserved < quantity |
| 404 | Product not found | Product ID không tồn tại |
| 404 | Inventory not found | Inventory không tìm thấy |
| 500 | Internal server error | Lỗi server |

---

## 📝 Ví Dụ Workflow Hoàn Chỉnh

### Scenario: Bán 3 chiếc MacBook

```javascript
// Step 1: Tạo sản phẩm
POST /products
{
  "name": "MacBook Pro 16",
  "price": 2499,
  "sku": "MBPRO-16-001"
}
Response: product_id = "507f1f77bcf86cd799439011"

// Step 2: Thêm stock (nhập 50 chiếc)
POST /add-stock
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 50
}
Result: stock = 50

// Step 3: Khách đặt hàng (3 chiếc)
POST /reservation
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 3
}
Result: stock = 47, reserved = 3

// Step 4: Khách thanh toán, xác nhận bán
POST /sold
{
  "product": "507f1f77bcf86cd799439011",
  "quantity": 3
}
Result: stock = 47, reserved = 0, soldCount = 3

// Step 5: Kiểm tra trạng thái
GET /inventories/{inventory_id}
Result: {stock: 47, reserved: 0, soldCount: 3}
```

