import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import API from '../services/api';
import DashboardCards from '../components/DashboardCards';
import AiInsightsCard from '../components/AiInsightsCard';
import FinancialCharts from '../components/FinancialCharts';
import FilterBar from '../components/FilterBar';
import TransactionList from '../components/TransactionList';
import RecentActivityTimeline from '../components/RecentActivityTimeline';
import TransactionFormModal from '../components/TransactionFormModal';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtering states
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Fetch transactions from API based on active filters
  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (typeFilter !== 'all') params.type = typeFilter;
      if (categoryFilter !== 'all') params.category = categoryFilter;

      const response = await API.get('/transactions', { params });
      setTransactions(response.data);
    } catch (err) {
      console.error('Fetch transactions error:', err);
      setError('Failed to load transactions. Make sure your server & MongoDB connection are running.');
    } finally {
      setLoading(false);
    }
  }, [typeFilter, categoryFilter]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Open modal for new transaction
  const handleOpenAddModal = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  // Open modal for editing existing transaction
  const handleOpenEditModal = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  // Handle Add/Edit Form Submit
  const handleFormSubmit = async (formData) => {
    try {
      if (editingTransaction) {
        // Update transaction
        const response = await API.put(`/transactions/${editingTransaction._id}`, formData);
        setTransactions((prev) =>
          prev.map((t) => (t._id === editingTransaction._id ? response.data : t))
        );
      } else {
        // Add new transaction
        const response = await API.post('/transactions', formData);
        setTransactions((prev) => [response.data, ...prev]);
      }
      setIsModalOpen(false);
      setEditingTransaction(null);
      // Re-fetch to apply any filters if needed
      fetchTransactions();
    } catch (err) {
      console.error('Save transaction error:', err);
      alert(err.response?.data?.message || 'Failed to save transaction');
    }
  };

  // Handle Delete Transaction
  const handleDeleteTransaction = async (id) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) return;

    try {
      await API.delete(`/transactions/${id}`);
      setTransactions((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error('Delete transaction error:', err);
      alert('Failed to delete transaction');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="container"
    >
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Welcome back, {user?.username}! 👋</h1>
          <p className="dashboard-subtitle">
            Here is your financial dashboard, smart analytics, and recent activity.
          </p>
        </div>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {/* Summary Cards */}
      <DashboardCards transactions={transactions} />

      {/* AI Insights Card */}
      <div style={{ marginBottom: '2rem' }}>
        <AiInsightsCard transactions={transactions} />
      </div>

      {/* Recharts Analytics Section */}
      <FinancialCharts transactions={transactions} />

      {/* Filter Bar */}
      <div style={{ marginBottom: '1.5rem' }}>
        <FilterBar
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          onOpenAddModal={handleOpenAddModal}
        />
      </div>

      {/* Bento Layout for Table & Timeline */}
      <div className="bento-grid">
        <div className="bento-item-8">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              Loading your transactions...
            </div>
          ) : (
            <TransactionList
              transactions={transactions}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteTransaction}
            />
          )}
        </div>

        <div className="bento-item-4">
          <RecentActivityTimeline transactions={transactions} />
        </div>
      </div>

      {/* Form Modal for Add/Edit */}
      <TransactionFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTransaction(null);
        }}
        onSubmit={handleFormSubmit}
        initialData={editingTransaction}
      />
    </motion.div>
  );
};

export default Dashboard;
