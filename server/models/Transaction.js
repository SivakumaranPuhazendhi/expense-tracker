// Transaction Schema and Model definition
const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: [true, 'Please add a transaction title'],
      trim: true
    },
    amount: {
      type: Number,
      required: [true, 'Please add a transaction amount'],
      min: [0.01, 'Amount must be greater than 0']
    },
    type: {
      type: String,
      enum: ['income', 'expense'],
      required: [true, 'Please select a transaction type (income or expense)']
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: [
        // Income categories
        'Salary',
        'Freelance',
        'Gift',
        // Expense categories
        'Food',
        'Shopping',
        'Transport',
        'Bills',
        'Entertainment',
        'Other'
      ]
    },
    date: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Transaction', TransactionSchema);
