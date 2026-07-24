import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { LogOut, User as UserIcon, Mail, ShieldCheck, Calendar, Receipt, TrendingUp, TrendingDown, Wallet } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState({
    totalCount: 0,
    totalIncome: 0,
    totalExpense: 0,
    netSavings: 0
  });

  useEffect(() => {
    const fetchUserStats = async () => {
      try {
        const response = await API.get('/transactions');
        const list = response.data || [];
        const income = list
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + Number(t.amount), 0);
        const expense = list
          .filter((t) => t.type === 'expense')
          .reduce((sum, t) => sum + Number(t.amount), 0);

        setStats({
          totalCount: list.length,
          totalIncome: income,
          totalExpense: expense,
          netSavings: income - expense
        });
      } catch (err) {
        console.error('Failed to load profile stats:', err);
      }
    };

    fetchUserStats();
  }, []);

  if (!user) return null;

  const userInitial = user.username ? user.username.charAt(0).toUpperCase() : 'U';
  const joinDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric'
      })
    : 'Active Member';

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card profile-card"
      >
        {/* User Avatar with Glowing Ring */}
        <div className="profile-avatar-container">
          <div className="profile-avatar">{userInitial}</div>
        </div>

        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}>
          {user.username}
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', marginBottom: '2rem' }}>
          Vault Premium Finance Account
        </p>

        {/* Statistics Grid */}
        <div className="profile-stats-grid">
          <div className="profile-stat-box">
            <div className="profile-stat-val" style={{ color: 'var(--primary)' }}>
              {stats.totalCount}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Total Transactions
            </div>
          </div>

          <div className="profile-stat-box">
            <div className="profile-stat-val" style={{ color: 'var(--success)' }}>
              ₹{stats.totalIncome.toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Total Income
            </div>
          </div>

          <div className="profile-stat-box">
            <div className="profile-stat-val" style={{ color: 'var(--danger)' }}>
              ₹{stats.totalExpense.toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Total Expense
            </div>
          </div>

          <div className="profile-stat-box">
            <div className="profile-stat-val" style={{ color: 'var(--secondary)' }}>
              ₹{stats.netSavings.toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Net Savings
            </div>
          </div>
        </div>

        {/* Details List */}
        <div className="profile-info-list">
          <div className="info-item">
            <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <UserIcon size={18} style={{ color: 'var(--primary)' }} /> Username
            </span>
            <span className="info-value">{user.username}</span>
          </div>

          <div className="info-item">
            <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Mail size={18} style={{ color: 'var(--secondary)' }} /> Email Address
            </span>
            <span className="info-value">{user.email}</span>
          </div>

          <div className="info-item">
            <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Calendar size={18} style={{ color: '#F59E0B' }} /> Member Since
            </span>
            <span className="info-value">{joinDate}</span>
          </div>

          <div className="info-item">
            <span className="info-label" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <ShieldCheck size={18} style={{ color: 'var(--success)' }} /> Security Status
            </span>
            <span className="info-value" style={{ color: 'var(--success)' }}>
              JWT Authenticated & MongoDB Encrypted
            </span>
          </div>
        </div>

        {/* Logout Button */}
        <div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={logout}
            className="btn-logout"
            style={{ width: '100%', justifyContent: 'center', padding: '0.95rem', fontSize: '1rem' }}
          >
            <LogOut size={18} />
            <span>Logout Account</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
