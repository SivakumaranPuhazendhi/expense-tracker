import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Filter } from 'lucide-react';

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Gift', 'Other'];
const EXPENSE_CATEGORIES = ['Food', 'Shopping', 'Transport', 'Bills', 'Entertainment', 'Other'];

const FilterBar = ({
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
  onOpenAddModal
}) => {
  // Determine available categories based on type filter selection
  let availableCategories = [];
  if (typeFilter === 'income') {
    availableCategories = INCOME_CATEGORIES;
  } else if (typeFilter === 'expense') {
    availableCategories = EXPENSE_CATEGORIES;
  } else {
    // Array deduplication for 'all' types
    availableCategories = Array.from(new Set([...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES]));
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="glass-card controls-bar"
    >
      <div className="filters-group">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
          <Filter size={18} style={{ color: 'var(--primary)' }} />
          <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>Filters:</span>
        </div>

        {/* Type Filter */}
        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setCategoryFilter('all'); // Reset category when type changes
          }}
          className="filter-select"
        >
          <option value="all">All Types (Income & Expense)</option>
          <option value="income">Income Only</option>
          <option value="expense">Expense Only</option>
        </select>

        {/* Category Filter */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Categories</option>
          {availableCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Add New Transaction Button with Motion */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={onOpenAddModal}
        className="btn-add"
      >
        <Plus size={18} />
        <span>Add Transaction</span>
      </motion.button>
    </motion.div>
  );
};

export default FilterBar;
