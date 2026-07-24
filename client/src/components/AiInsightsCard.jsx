import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Lightbulb, ShieldAlert, Award } from 'lucide-react';

const AiInsightsCard = ({ transactions = [] }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card ai-insights-card"
      >
        <div className="ai-header">
          <div className="ai-badge">
            <Sparkles size={14} />
            <span>AI Financial Insights</span>
          </div>
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
          Add transactions to unlock real-time intelligent financial observations and budgeting insights.
        </div>
      </motion.div>
    );
  }

  // Calculate dynamic statistics
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + Number(t.amount), 0);

  const netSavings = totalIncome - totalExpense;

  // Category breakdown for expenses
  const expenseTransactions = transactions.filter((t) => t.type === 'expense');
  const categoryTotals = {};

  expenseTransactions.forEach((t) => {
    const cat = t.category || 'Other';
    categoryTotals[cat] = (categoryTotals[cat] || 0) + Number(t.amount);
  });

  // Find top expense category
  let topCategory = '';
  let topCategoryAmount = 0;
  Object.keys(categoryTotals).forEach((cat) => {
    if (categoryTotals[cat] > topCategoryAmount) {
      topCategoryAmount = categoryTotals[cat];
      topCategory = cat;
    }
  });

  const topCategoryPercentage =
    totalExpense > 0 ? Math.round((topCategoryAmount / totalExpense) * 100) : 0;

  // Generate dynamic insights
  const insights = [];

  // Insight 1: Top spending category
  if (topCategory && topCategoryPercentage > 0) {
    insights.push({
      icon: <TrendingUp className="ai-icon" size={18} />,
      text: `You spent ${topCategoryPercentage}% of your total expenses on ${topCategory} (₹${topCategoryAmount.toLocaleString(
        'en-IN'
      )}).`
    });
  }

  // Insight 2: Net Savings or Deficit
  if (netSavings > 0) {
    insights.push({
      icon: <Award className="ai-icon" size={18} style={{ color: '#22C55E' }} />,
      text: `Your savings increased by ₹${netSavings.toLocaleString('en-IN')}. Great financial discipline!`
    });
  } else if (netSavings < 0) {
    insights.push({
      icon: <ShieldAlert className="ai-icon" size={18} style={{ color: '#EF4444' }} />,
      text: `Your total expenses exceed your income by ₹${Math.abs(netSavings).toLocaleString(
        'en-IN'
      )}. Consider lowering top costs.`
    });
  } else {
    insights.push({
      icon: <Lightbulb className="ai-icon" size={18} />,
      text: `Your income matches your expenses exactly. Aim for a 20% net savings buffer.`
    });
  }

  // Insight 3: Financial Ratio Tip
  const expenseRatio = totalIncome > 0 ? Math.round((totalExpense / totalIncome) * 100) : 0;
  if (totalIncome > 0) {
    if (expenseRatio <= 50) {
      insights.push({
        icon: <Lightbulb className="ai-icon" size={18} style={{ color: '#00D4FF' }} />,
        text: `Your expense-to-income ratio is a healthy ${expenseRatio}%. Excellent budget management.`
      });
    } else {
      insights.push({
        icon: <Lightbulb className="ai-icon" size={18} style={{ color: '#F59E0B' }} />,
        text: `Your expenses account for ${expenseRatio}% of your total income. Consider putting 15% into emergency savings.`
      });
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass-card ai-insights-card"
    >
      <div className="ai-header">
        <div className="ai-badge">
          <Sparkles size={14} />
          <span>AI Financial Insights</span>
        </div>
      </div>

      <div className="ai-grid">
        {insights.map((item, index) => (
          <div key={index} className="ai-bullet">
            {item.icon}
            <div>{item.text}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AiInsightsCard;
