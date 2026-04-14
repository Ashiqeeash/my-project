# Vegbea Project Setup Instructions

This project contains:
1. **Vegbea Backend API**: Node.js/Express/MySQL
2. **Vegbea Admin Dashboard**: React/Vite

## 1. Backend Setup

1.  **Database**:
    *   Create a MySQL database named `ecommerce_db`.
    *   Import the SQL schema from `./backend/ecommerce_db.sql`.
2.  **Environment**:
    *   Update `./backend/.env` with your MySQL credentials.
3.  **Run**:
    ```bash
    cd backend
    npm install
    node seed.js  # Seeds the admin user
    node server.js
    ```
    *   **Default Admin**: `admin@example.com` / `admin123`

## 2. Admin Dashboard Setup

1.  **Run**:
    ```bash
    cd admin-dashboard
    npm install
    npm run dev
    ```
2.  Open `http://localhost:5173` to access the dashboard.

## 3. Connect Existing Frontend

To connect your existing customer frontend to this backend:
1.  Set the base URL for your API calls to `http://localhost:5000/api`.
2.  Use the endpoints defined in `./backend/api_documentation.md`.
3.  Ensure you include the JWT token in the `Authorization: Bearer <token>` header for protected routes like placing an order.

## Logistics Flow
- Order status: `Pending` -> `Packed` -> `Shipped` -> `Delivered`
- Admin can assign tracking numbers in the **Deliveries** section.
