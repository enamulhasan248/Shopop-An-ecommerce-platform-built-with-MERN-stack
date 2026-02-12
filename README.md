# Shopop - MERN E-Commerce Platform

A robust, full-stack e-commerce application built with the MERN stack (MongoDB, Express, React, Node.js). This project features role-based authentication, product management, shopping cart functionality, order processing with stock management, and a comprehensive admin dashboard.

## 🚀 Tech Stack

### Backend
*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Database**: MongoDB (Mongoose ODM)
*   **Authentication**: JWT (JSON Web Tokens)
*   **Image Storage**: Cloudinary (or local fallback)

### Frontend
*   **Framework**: React (Vite)
*   **Styling**: Tailwind CSS
*   **State Management**: Redux Toolkit
*   **Routing**: React Router v6
*   **HTTP Client**: Axios
*   **Icons**: Lucide React

---

## 🛠️ Setup Instructions

### Prerequisites
*   Node.js (v16+)
*   MongoDB (Local or Atlas)
*   Cloudinary Account (Optional, for image hosting)

### 1. Clone & Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Environment Configuration

Create a `.env` file in the **root** directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_key_change_this
NODE_ENV=development

# Optional: Cloudinary for Image Uploads
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Production Helper
FRONTEND_URL=http://localhost:5173
```

Create a `.env` file in the **client** directory:

```env
# Point to your backend API
VITE_API_URL=http://localhost:5000/api
```

### 3. Run the Application

You need to run both the backend and frontend servers.

**Backend:**
```bash
# From root directory
node server.js
# Server runs on http://localhost:5000
```

**Frontend:**
```bash
# Open a new terminal, from root directory:
cd client
npm run dev
# Client runs on http://localhost:5173
```

---

## 📊 Database Schema & ER Diagram

The database consists of 5 main collections: **Users**, **Products**, **Orders**, **Carts**, and **Categories**.

```mermaid
erDiagram
    User ||--o{ Order : places
    User ||--o{ Cart : owns
    Order ||--|{ OrderItem : contains
    Cart ||--|{ CartItem : contains
    Product ||--o{ OrderItem : included_in
    Product ||--o{ CartItem : included_in
    Category ||--o{ Product : classifies

    User {
        ObjectId _id
        string name
        string email
        string password
        string role "Admin | Customer"
        boolean isBanned
    }

    Product {
        ObjectId _id
        string title
        string description
        number price
        number stockQuantity
        string imageUrl
        string category
        boolean isFeatured
    }

    Order {
        ObjectId _id
        ObjectId userId
        number totalPrice
        string status "Pending | Shipped | Delivered | Cancelled"
        Date createdAt
    }

    OrderItem {
        ObjectId productId
        string title
        number quantity
        number price
    }

    Category {
        ObjectId _id
        string name
        string slug
        string description
    }
```

---

## 🏗️ Key Architectural Decisions

1.  **Stateless Authentication (JWT)**:
    *   We use JWTs stored in the frontend (Redux state/LocalStorage) for authentication. This allows the backend to be stateless and easily scalable (e.g., on serverless platforms like Render).

2.  **Dual-Layer Validation**:
    *   **Frontend**: Immediate feedback using React state and HTML5 validation.
    *   **Backend**: Strong validation using `express-validator` and Mongoose Schema validation. This ensures data integrity even if API is accessed directly.

3.  **Transactional Logic via Mongoose Hooks**:
    *   Instead of complex controller logic, we use Mongoose Middleware (`pre-save`, `post-save`) to handle business rules:
        *   **Stock Check**: `pre('validate')` ensures enough stock exists before an order is even valid.
        *   **Price Calculation**: `pre('save')` calculates total price from DB data (trusting frontend prices is a security risk).
        *   **Stock Deduction**: `pre('save')` automatically decrements inventory when a new order is placed.

4.  **Optimistic UI vs Reliable State**:
    *   We use Redux Toolkit's `createAsyncThunk` for API calls. The UI waits for server confirmation to ensure consistency (e.g., not showing an item in cart if stock check failed), prioritizing accuracy over optimistic updates for critical e-commerce actions.

5.  **Dynamic Image Handling**:
    *   The frontend uses a utility helper to determine if an image URL is local (`/uploads/...`) or remote (`cloudinary...`). This allows seamless switching between local dev environments and cloud production without code changes.

---

## 📝 Assumptions Made

1.  **Single Vendor**: The system is designed for a single shop owner (Admin) selling to multiple customers. Multi-vendor support is not included.
2.  **Currency**: All prices are in USD ($).
3.  **Stock Reservation**: Stock is deducted immediately upon **Order Placement**, not upon payment (since payment is simulated) or adding to cart. This prevents holding stock for abandoned carts.
4.  **Deployment Environment**: The app assumes a stateless deployment for the backend (e.g., Render/Heroku), necessitating Cloudinary for persistent image storage.
