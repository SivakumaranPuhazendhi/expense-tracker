import React from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from 'recharts';
import { PieChart as PieIcon, TrendingUp, BarChart3 } from 'lucide-react';

const CATEGORY_COLORS = {
  Food: '#F59E0B',
  Shopping: '#EC4899',
  Transport: '#00D4FF',
  Bills: '#EF4444',
  Entertainment: '#8B5CF6',
  Salary: '#22C55E',
  Freelance: '#7C5CFF',
  Gift: '#10B981',
  Other: '#64748B'
};

const DEFAULT_COLORS = ['#7C5CFF', '#00D4FF', '#22C55E', '#F59E0B', '#EC4899', '#8B5CF6', '#EF4444'];

// Custom Recharts Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-recharts-tooltip">
        <p style={{ fontWeight: 700, marginBottom: '0.35rem' }}>
          {label || payload[0].name}
        </p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color || '#00D4FF', fontSize: '0.85rem' }}>
            {entry.name}: <span style={{ fontWeight: 700 }}>₹{Number(entry.value).toLocaleString('en-IN')}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const FinancialCharts = ({ transactions = [] }) => {
  // 1. Prepare Pie Chart Data (Expenses by Category)
  const expenseTransactions = transactions.filter((t) => t.type === 'expense');
  const categoryMap = {};

  expenseTransactions.forEach((t) => {
    const cat = t.category || 'Other';
    categoryMap[cat] = (categoryMap[cat] || 0) + Number(t.amount);
  });

  const pieChartData = Object.keys(categoryMap).map((cat) => ({
    name: cat,
    value: categoryMap[cat]
  }));

  // 2. Prepare Area/Line Chart Data (Income vs Expense grouped by Date)
  const dateMap = {};
  const sortedTransactions = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

  sortedTransactions.forEach((t) => {
    const formattedDate = new Date(t.date).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric'
    });

    if (!dateMap[formattedDate]) {
      dateMap[formattedDate] = { date: formattedDate, income: 0, expense: 0 };
    }

    if (t.type === 'income') {
      dateMap[formattedDate].income += Number(t.amount);
    } else {
      dateMap[formattedDate].expense += Number(t.amount);
    }
  });

  const areaChartData = Object.values(dateMap);

  // 3. Prepare Bar Chart Data (Category Spend Comparison)
  const barChartData = Object.keys(categoryMap).map((cat) => ({
    category: cat,
    amount: categoryMap[cat]
  }));

  return (
    <>
      {/* 2-Column Row for Pie & Line/Area Charts */}
      <div className="bento-grid">
        {/* Expense Categories Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card chart-card bento-item-6"
        >
          <div className="chart-header">
            <div>
              <h3 className="chart-title">
                <PieIcon size={20} style={{ color: '#7C5CFF' }} />
                <span>Expense Breakdown</span>
              </h3>
              <p className="chart-subtitle">Distribution by category</p>
            </div>
          </div>

          {pieChartData.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              No expense data available for chart.
            </div>
          ) : (
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={CATEGORY_COLORS[entry.name] || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                        stroke="rgba(11, 16, 32, 0.8)"
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    formatter={(value) => <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </motion.div>

        {/* Income vs Expense Line / Area Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="glass-card chart-card bento-item-6"
        >
          <div className="chart-header">
            <div>
              <h3 className="chart-title">
                <TrendingUp size={20} style={{ color: '#00D4FF' }} />
                <span>Cash Flow Trends</span>
              </h3>
              <p className="chart-subtitle">Income vs Expense timeline</p>
            </div>
          </div>

          {areaChartData.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
              No cash flow data available for chart.
            </div>
          ) : (
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <AreaChart data={areaChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22C55E" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" />
                  <XAxis dataKey="date" stroke="var(--text-dim)" fontSize={12} tickLine={false} />
                  <YAxis stroke="var(--text-dim)" fontSize={12} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    formatter={(value) => <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{value}</span>}
                  />
                  <Area
                    type="monotone"
                    dataKey="income"
                    name="Income"
                    stroke="#22C55E"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorIncome)"
                  />
                  <Area
                    type="monotone"
                    dataKey="expense"
                    name="Expense"
                    stroke="#EF4444"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorExpense)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </motion.div>
      </div>

      {/* Category Spend Bar Chart */}
      {barChartData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card chart-card"
          style={{ marginBottom: '2rem' }}
        >
          <div className="chart-header">
            <div>
              <h3 className="chart-title">
                <BarChart3 size={20} style={{ color: '#22C55E' }} />
                <span>Category Spend Comparison</span>
              </h3>
              <p className="chart-subtitle">Compare total spending across categories</p>
            </div>
          </div>

          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={barChartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-glass)" />
                <XAxis dataKey="category" stroke="var(--text-dim)" fontSize={12} tickLine={false} />
                <YAxis stroke="var(--text-dim)" fontSize={12} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="amount" name="Expense Amount" radius={[8, 8, 0, 0]}>
                  {barChartData.map((entry, index) => (
                    <Cell
                      key={`bar-${index}`}
                      fill={CATEGORY_COLORS[entry.category] || DEFAULT_COLORS[index % DEFAULT_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}
    </>
  );
};

export default FinancialCharts;
