# 💰 Personal Expense Tracker

A clean, modern full-stack **Personal Expense Tracker** mini-project built using **React (Vite)**, **Node.js**, **Express**, and **MongoDB (Mongoose)** with **JWT Authentication**.

---

## 🌟 Features

- **🔐 User Authentication**
  - Secure User Registration & Login with `bcrypt` password hashing.
  - JWT (JSON Web Token) persistent session management.
  - Protected API routes & client-side route guards.

- **📊 Interactive Dashboard**
  - **Total Income**: Sum of all income transactions.
  - **Total Expense**: Sum of all expense transactions.
  - **Current Balance**: Calculated real-time dynamic balance.
  - Responsive financial summary cards with interactive animations.

- **💸 Transaction Management (CRUD)**
  - Add, Edit, and Delete transactions easily.
  - Fields: Title, Amount, Type (Income / Expense), Category, Date.
  - Dynamic dropdown categories based on selected transaction type.

- **🎯 Categorization & Filtering**
  - **Income Categories**: Salary, Freelance, Gift, Other
  - **Expense Categories**: Food, Shopping, Transport, Bills, Entertainment, Other
  - Instant client-side & server-side filtering by **Category** and **Transaction Type**.

- **👤 Profile Management**
  - View logged-in user profile details (Username, Email).
  - Quick Logout functionality.

---

## 📂 Project Structure

```text
ExpenseTracker/
├── .env.example            # Root environment variables reference
├── README.md               # Setup and project documentation
├── server/                 # Express + Node.js + MongoDB Backend (MVC)
│   ├── .env                # Server configuration (MONGODB_URI, JWT_SECRET, PORT)
│   ├── .env.example        # Server env reference
│   ├── package.json        # Backend dependencies
│   ├── index.js            # Express server entry point
│   ├── config/
│   │   └── db.js           # Mongoose MongoDB connection setup
│   ├── models/             # Mongoose Schemas (User, Transaction)
│   │   ├── User.js
│   │   └── Transaction.js
│   ├── controllers/        # Business logic controllers
│   │   ├── authController.js
│   │   └── transactionController.js
│   ├── middleware/         # Auth verification middleware
│   │   └── authMiddleware.js
│   └── routes/             # RESTful API Endpoints
│       ├── authRoutes.js
│       └── transactionRoutes.js
└── client/                 # React (Vite) Frontend
    ├── package.json        # Frontend dependencies
    ├── vite.config.js      # Vite build configuration
    ├── index.html          # HTML entry point
    └── src/
        ├── index.css       # Global design system & modern dark styling
        ├── main.jsx        # React application entry
        ├── App.jsx         # Routes & Layout container
        ├── services/
        │   └── api.js      # Axios instance with auth interceptor
        ├── context/
        │   └── AuthContext.jsx # Global Authentication Context
        ├── components/     # UI Components
        │   ├── Navbar.jsx
        │   ├── DashboardCards.jsx
        │   ├── FilterBar.jsx
        │   ├── TransactionFormModal.jsx
        │   └── TransactionList.jsx
        └── pages/          # Page Views
            ├── Login.jsx
            ├── Register.jsx
            ├── Dashboard.jsx
            └── Profile.jsx
```

---

## 🛠️ Tech Stack

### **Frontend**
- **React (Vite)**
- **React Router DOM v6**
- **Axios**
- **Lucide React** (Modern Icons)
- **Vanilla CSS** (Custom Design Tokens & Glassmorphism UI)

### **Backend**
- **Node.js**
- **Express.js**
- **MongoDB Atlas & Mongoose**
- **JSON Web Token (JWT)**
- **bcryptjs**
- **dotenv** & **cors**

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description | Protected |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/register` | Register a new user | ❌ |
| `POST` | `/api/auth/login` | Login user & return JWT token | ❌ |
| `GET` | `/api/transactions` | Fetch all user transactions (supports `?type=` & `?category=`) | ✅ |
| `POST` | `/api/transactions` | Add a new transaction | ✅ |
| `PUT` | `/api/transactions/:id` | Update an existing transaction | ✅ |
| `DELETE` | `/api/transactions/:id` | Delete a transaction | ✅ |

---

## 🚀 Quick Setup Instructions

### 1️⃣ Step 1: Clone or Navigate to Project
Make sure you are in the project root directory:
```bash
cd ExpenseTracker
```

### 2️⃣ Step 2: Configure Environment Variables
Navigate to the `server/` directory and configure `.env`:
```bash
# Open server/.env and fill in your MongoDB connection string
```

Contents of `server/.env`:
```env
MONGODB_URI=mongodb+srv://<your_user>:<your_password>@cluster.mongodb.net/expensetracker?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_12345
PORT=5000
```
> 💡 *Note: Replace `MONGODB_URI` with your real MongoDB Atlas connection string or local MongoDB URI (`mongodb://localhost:27017/expensetracker`).*

### 3️⃣ Step 3: Start the Backend Server
```bash
cd server
npm install   # If not already installed
npm run dev   # Or: node index.js
```
The server will start on **`http://localhost:5000`**.

### 4️⃣ Step 4: Start the Frontend React App
In a new terminal window:
```bash
cd client
npm install   # If not already installed
npm run dev
```
Open your browser and visit **`http://localhost:5173`**.

---

## 📝 License
This project is open-source and created for educational purposes.
