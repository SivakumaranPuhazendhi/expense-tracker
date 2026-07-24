import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, Trash2, Receipt } from 'lucide-react';

const TransactionList = ({ transactions = [], onEdit, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="glass-card transactions-container">
        <div className="empty-state">
          <Receipt className="empty-icon" />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>No Transactions Found</h3>
          <p style={{ fontSize: '0.9rem', marginTop: '0.4rem' }}>
            Get started by clicking the "Add Transaction" button above.
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      className="glass-card transactions-container"
    >
      <div className="list-header">
        <h3 className="list-title">All Transactions ({transactions.length})</h3>
      </div>
      <div className="table-responsive">
        <table className="transaction-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {transactions.map((transaction) => {
                const formattedDate = new Date(transaction.date).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                });

                const isIncome = transaction.type === 'income';

                return (
                  <motion.tr
                    key={transaction._id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.3 }}
                  >
                    <td style={{ fontWeight: 700, color: 'var(--text-main)' }}>{transaction.title}</td>
                    <td>
                      <span className="category-tag">{transaction.category}</span>
                    </td>
                    <td>
                      <span style={{ color: 'var(--text-dim)', fontSize: '0.875rem' }}>
                        {formattedDate}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${isIncome ? 'badge-income' : 'badge-expense'}`}>
                        {transaction.type}
                      </span>
                    </td>
                    <td>
                      <span
                        className={isIncome ? 'amount-income' : 'amount-expense'}
                        style={{ fontWeight: 800, fontSize: '1rem' }}
                      >
                        {isIncome ? '+' : '-'}₹{Number(transaction.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td>
                      <div className="actions-cell">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => onEdit(transaction)}
                          className="btn-icon"
                          title="Edit Transaction"
                        >
                          <Edit2 size={15} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => onDelete(transaction._id)}
                          className="btn-icon btn-icon-delete"
                          title="Delete Transaction"
                        >
                          <Trash2 size={15} />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default TransactionList;
