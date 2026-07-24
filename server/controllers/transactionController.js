// Transaction Controller handling CRUD operations & filtering
const Transaction = require('../models/Transaction');

// @desc    Get all transactions for logged in user (with optional filters)
// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res) => {
  try {
    const { type, category } = req.query;

    // Filter query object linked to authenticated user
    const query = { user: req.user._id };

    if (type && type !== 'all') {
      query.type = type;
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    // Fetch transactions sorted by date descending (newest first)
    const transactions = await Transaction.find(query).sort({ date: -1 });

    res.json(transactions);
  } catch (error) {
    console.error('Get Transactions Error:', error);
    res.status(500).json({ message: 'Failed to fetch transactions' });
  }
};

// @desc    Add a new transaction
// @route   POST /api/transactions
// @access  Private
const addTransaction = async (req, res) => {
  try {
    const { title, amount, type, category, date } = req.body;

    if (!title || !amount || !type || !category) {
      return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    const transaction = await Transaction.create({
      user: req.user._id,
      title,
      amount: Number(amount),
      type,
      category,
      date: date || Date.now()
    });

    res.status(201).json(transaction);
  } catch (error) {
    console.error('Add Transaction Error:', error);
    res.status(500).json({ message: error.message || 'Failed to add transaction' });
  }
};

// @desc    Update a transaction
// @route   PUT /api/transactions/:id
// @access  Private
const updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Ensure transaction belongs to authenticated user
    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to update this transaction' });
    }

    const { title, amount, type, category, date } = req.body;

    transaction.title = title || transaction.title;
    transaction.amount = amount ? Number(amount) : transaction.amount;
    transaction.type = type || transaction.type;
    transaction.category = category || transaction.category;
    transaction.date = date || transaction.date;

    const updatedTransaction = await transaction.save();

    res.json(updatedTransaction);
  } catch (error) {
    console.error('Update Transaction Error:', error);
    res.status(500).json({ message: error.message || 'Failed to update transaction' });
  }
};

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Ensure transaction belongs to authenticated user
    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized to delete this transaction' });
    }

    await transaction.deleteOne();

    res.json({ id: req.params.id, message: 'Transaction removed successfully' });
  } catch (error) {
    console.error('Delete Transaction Error:', error);
    res.status(500).json({ message: 'Failed to delete transaction' });
  }
};

module.exports = {
  getTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction
};
