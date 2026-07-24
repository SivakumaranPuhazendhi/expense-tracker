import React from 'react';
import { motion } from 'framer-motion';
import { History, ArrowDownLeft, ArrowUpRight, ShoppingBag, Utensils, Car, FileText, Film, DollarSign, Gift } from 'lucide-react';

const CATEGORY_ICONS = {
  Food: <Utensils size={18} style={{ color: '#F59E0B' }} />,
  Shopping: <ShoppingBag size={18} style={{ color: '#EC4899' }} />,
  Transport: <Car size={18} style={{ color: '#00D4FF' }} />,
  Bills: <FileText size={18} style={{ color: '#EF4444' }} />,
  Entertainment: <Film size={18} style={{ color: '#8B5CF6' }} />,
  Salary: <ArrowDownLeft size={18} style={{ color: '#22C55E' }} />,
  Freelance: <DollarSign size={18} style={{ color: '#7C5CFF' }} />,
  Gift: <Gift size={18} style={{ color: '#10B981' }} />
};

const RecentActivityTimeline = ({ transactions = [] }) => {
  // Take recent 5 transactions
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  if (recentTransactions.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="glass-card timeline-container"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        <History size={20} style={{ color: 'var(--secondary)' }} />
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Recent Financial Activity</h3>
      </div>

      <div className="timeline-list">
        {recentTransactions.map((item, index) => {
          const formattedDate = new Date(item.date).toLocaleDateString('en-IN', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          });

          const isIncome = item.type === 'income';

          return (
            <motion.div
              key={item._id || index}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="timeline-item"
            >
              <div className="timeline-icon">
                {CATEGORY_ICONS[item.category] || (isIncome ? <ArrowDownLeft size={18} style={{ color: '#22C55E' }} /> : <ArrowUpRight size={18} style={{ color: '#EF4444' }} />)}
              </div>
              <div className="timeline-content">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {item.category} • {formattedDate}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div
                    className={isIncome ? 'amount-income' : 'amount-expense'}
                    style={{ fontWeight: 800, fontSize: '1.05rem' }}
                  >
                    {isIncome ? '+' : '-'}₹{Number(item.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </div>
                  <span className={`badge ${isIncome ? 'badge-income' : 'badge-expense'}`} style={{ marginTop: '0.25rem' }}>
                    {item.type}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RecentActivityTimeline;
