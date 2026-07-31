// Entry point for Express backend server
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

// Initialize Express App
const app = express();

// Connect to MongoDB Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));
// Register Visitor Activity Logging API routes (/api/visitor and /api/visitor/report)
app.use('/api/visitor', require('./routes/visitorRoutes'));


// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Personal Expense Tracker API is running' });
});

// Root endpoint redirect / info
app.get('/', (req, res) => {
  res.send('Expense Tracker Backend Server is Live!');
});

// Error handling middleware for unhandled endpoints
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Expense Tracker Backend Server running on port ${PORT}`);
});
