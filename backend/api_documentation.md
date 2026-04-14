# Vegbea API Documentation

**Base URL:** `http://localhost:5000/api`

## Authentication

### User Register
- **POST** `/auth/register`
- **Body:** `{ name, email, password, phone }`

### User Login
- **POST** `/auth/login`
- **Body:** `{ email, password }`
- **Response:** `{ token, user: { id, name, email } }`

### Admin Login
- **POST** `/auth/admin/login`
- **Body:** `{ email, password }`
- **Response:** `{ token, admin: { id, name, email } }`

---

## Products & Categories

### Get All Categories
- **GET** `/categories`

### Create Category (Admin Only)
- **POST** `/categories`
- **Header:** `Authorization: Bearer <admin_token>`
- **Body:** `{ name, status }`

### Get All Products
- **GET** `/products`

### Create Product (Admin Only)
- **POST** `/products`
- **Header:** `Authorization: Bearer <admin_token>`
- **Body:** `FormData` (name, category_id, price, stock, description, image file)

---

## Orders

### Place Order (Customer)
- **POST** `/orders`
- **Header:** `Authorization: Bearer <user_token>`
- **Body:**
```json
{
    "user_id": 1,
    "total_amount": 150.00,
    "payment_method": "Card",
    "items": [
        { "product_id": 5, "quantity": 2, "price": 75.00 }
    ]
}
```

### Get Stats (Admin Only)
- **GET** `/orders/stats`
- **Header:** `Authorization: Bearer <admin_token>`

---

## Deliveries

### Update Delivery (Admin Only)
- **PUT** `/deliveries/:id`
- **Body:** `{ delivery_status, tracking_number }`
