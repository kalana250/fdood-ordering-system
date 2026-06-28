# 🍕 Food Ordering System

A full-stack food ordering web application built with React.js and Node.js, featuring customer ordering, admin management, and PayHere payment integration.

![Food Ordering System](https://img.shields.io/badge/React-18.x-blue)
![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![MongoDB](https://img.shields.io/badge/MongoDB-6.x-brightgreen)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 📋 Features

### Customer Features
- ✅ User Registration & Login with JWT authentication
- ✅ Browse food items with category filtering
- ✅ Search food items
- ✅ Add items to cart
- ✅ Place orders
- ✅ PayHere Sandbox payment integration
- ✅ Order confirmation page

### Admin Features
- ✅ Admin Dashboard
- ✅ View all customer orders
- ✅ Update order status (Pending → Confirmed → Preparing → Out for Delivery → Delivered)
- ✅ View customer details
- ✅ View payment status
- ✅ Manage food items (CRUD operations)

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI Framework
- **React Router** - Navigation
- **Context API** - State Management
- **Axios** - HTTP Client
- **React Icons** - Icons
- **Framer Motion** - Animations
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime Environment
- **Express.js** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcryptjs** - Password Hashing

### Payment
- **PayHere Sandbox** - Payment Gateway Integration

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/food-ordering-system.git
cd food-ordering-system
```

### 2. Backend Setup
```bash
cd backend
npm install
```

## Create a .env file in the backend directory:
```bash
env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food_ordering
JWT_SECRET=your_super_secret_jwt_key_here

# PayHere Sandbox Credentials (Optional)
PAYHERE_MERCHANT_ID=your_merchant_id
PAYHERE_SECRET=your_merchant_secret
PAYHERE_SANDBOX_URL=https://sandbox.payhere.lk/pay/checkout
```

## 3. Frontend Setup
```bash
cd frontend
npm install
```

## 4. Seed Database
```bash
cd backend
node seed.js
```

## This will create:

Admin user: admin@foodapp.com / admin123

Sample food items

## 5. Run the Application
Backend:

```bash
cd backend
npm run dev
```
Frontend:

```bash
cd frontend
npm start
```
### 6. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Admin Login: admin@foodapp.com / admin123