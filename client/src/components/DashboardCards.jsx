import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight, Wallet } from 'lucide-react';

// Custom CountUp Component
const AnimatedNumber = ({ value }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const duration = 800; // ms
    const startValue = displayValue;
    const endValue = Number(value) || 0;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = startValue + (endValue - startValue) * progress;
      setDisplayValue(current);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [value]);

  return (
    <span>
      ₹{displayValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </span>
  );
};

const DashboardCards = ({ transactions = [] }) => {
  // Calculate Totals
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1]
      }
    })
  };

  return (
    <div className="cards-grid">
      {/* Total Income Card */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="glass-card glass-card-hover summary-card card-income"
      >
        <div>
          <div className="card-title">Total Income</div>
          <div className="card-amount amount-income">
            +<AnimatedNumber value={totalIncome} />
          </div>
        </div>
        <div className="card-icon-wrapper icon-income">
          <ArrowDownLeft size={28} />
        </div>
      </motion.div>

      {/* Total Expense Card */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="glass-card glass-card-hover summary-card card-expense"
      >
        <div>
          <div className="card-title">Total Expense</div>
          <div className="card-amount amount-expense">
            -<AnimatedNumber value={totalExpense} />
          </div>
        </div>
        <div className="card-icon-wrapper icon-expense">
          <ArrowUpRight size={28} />
        </div>
      </motion.div>

      {/* Net Balance Card */}
      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="glass-card glass-card-hover summary-card card-balance"
      >
        <div>
          <div className="card-title">Current Balance</div>
          <div className={`card-amount ${balance >= 0 ? 'amount-income' : 'amount-expense'}`}>
            <AnimatedNumber value={balance} />
          </div>
        </div>
        <div className="card-icon-wrapper icon-balance">
          <Wallet size={28} />
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardCards;
