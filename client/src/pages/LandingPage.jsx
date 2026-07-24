import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Zap,
  PieChart as PieIcon,
  Wallet,
  ArrowRight,
  CheckCircle,
  Star,
  DollarSign,
  Smartphone,
  ChevronDown,
  Mail,
  Send,
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  CreditCard,
  Lock,
  Globe
} from 'lucide-react';

const LandingPage = ({ onOpenAuthModal }) => {
  // FAQ Accordion Toggle State
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="landing-page-wrapper">
      {/* 1. HERO SECTION */}
      <section className="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ textAlign: 'center', paddingTop: '3.5rem', paddingBottom: '3rem' }}>
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.75rem' }}
          >
            <span className="ai-badge" style={{ fontSize: '0.875rem', padding: '0.45rem 1.15rem', borderRadius: 'var(--radius-full)' }}>
              <Sparkles size={16} />
              Vault 2.0 • AI-Powered Financial Intelligence
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hero-title"
            style={{
              fontSize: '3.75rem',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-1.5px',
              maxWidth: '920px',
              margin: '0 auto 1.5rem auto'
            }}
          >
            Manage Your Money with{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #7C5CFF 0%, #00D4FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              TrackFi-Level Precision
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: '1.2rem',
              color: 'var(--text-muted)',
              maxWidth: '700px',
              margin: '0 auto 2.5rem auto',
              lineHeight: 1.6
            }}
          >
            Effortlessly track income, analyze spending categories in Indian Rupee (₹), receive dynamic AI insights, and achieve total financial freedom.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '3.5rem' }}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenAuthModal('register')}
              className="btn-primary"
              style={{ width: 'auto', padding: '1rem 2.25rem', fontSize: '1.05rem', borderRadius: 'var(--radius-full)' }}
            >
              <span>Get Started Free</span>
              <ArrowRight size={20} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenAuthModal('login')}
              className="btn-primary"
              style={{
                width: 'auto',
                padding: '1rem 2.25rem',
                fontSize: '1.05rem',
                borderRadius: 'var(--radius-full)',
                background: 'var(--bg-card-glass)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-main)',
                boxShadow: 'none'
              }}
            >
              <span>Sign In to Account</span>
            </motion.button>
          </motion.div>

          {/* FLOATING BENTO ANALYTICS CARDS (Around Hero) */}
          <div className="bento-grid" style={{ marginBottom: '3rem' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card summary-card bento-item-4 card-income"
            >
              <div>
                <div className="card-title">Monthly Income</div>
                <div className="card-amount amount-income">+₹1,45,000.00</div>
              </div>
              <div className="card-icon-wrapper icon-income">
                <ArrowDownLeft size={28} />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="glass-card summary-card bento-item-4 card-expense"
            >
              <div>
                <div className="card-title">Monthly Expense</div>
                <div className="card-amount amount-expense">-₹52,400.00</div>
              </div>
              <div className="card-icon-wrapper icon-expense">
                <ArrowUpRight size={28} />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="glass-card summary-card bento-item-4 card-balance"
            >
              <div>
                <div className="card-title">Net Savings</div>
                <div className="card-amount amount-income">₹92,600.00</div>
              </div>
              <div className="card-icon-wrapper icon-balance">
                <Wallet size={28} />
              </div>
            </motion.div>
          </div>

          {/* LARGE INTERACTIVE DASHBOARD MOCKUP ILLUSTRATION (PURE CSS & REACT) */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="glass-card"
            style={{
              borderRadius: '24px',
              padding: '1.5rem',
              maxWidth: '1080px',
              margin: '0 auto',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(124, 92, 255, 0.25)',
              border: '1px solid rgba(124, 92, 255, 0.3)',
              textAlign: 'left'
            }}
          >
            {/* Window Header Dots */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-glass)' }}>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#EF4444' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#F59E0B' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#22C55E' }}></div>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Vault Finance Dashboard Preview
              </div>
              <div style={{ fontSize: '0.75rem', background: 'rgba(34, 197, 94, 0.15)', color: '#22C55E', padding: '0.2rem 0.6rem', borderRadius: '12px', fontWeight: 700 }}>
                ● Live Sync
              </div>
            </div>

            {/* Inner Dashboard Layout Preview */}
            <div className="bento-grid" style={{ marginBottom: 0 }}>
              {/* Mini AI Insight Box */}
              <div className="glass-card ai-insights-card bento-item-12" style={{ padding: '1.25rem' }}>
                <div className="ai-header">
                  <div className="ai-badge">
                    <Sparkles size={14} />
                    <span>Real-Time AI Insight</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.925rem', color: 'var(--text-main)' }}>
                  Your savings increased by <strong>₹42,600</strong> this month. Top expense category is <strong>Food & Dining (38%)</strong>.
                </div>
              </div>

              {/* Chart Mockup Box */}
              <div className="glass-card bento-item-8" style={{ padding: '1.5rem', background: 'var(--bg-input)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TrendingUp size={18} style={{ color: 'var(--secondary)' }} />
                    <span>Cash Flow Trend Analytics</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Jul 2026</span>
                </div>
                {/* SVG Graph Graphic */}
                <div style={{ width: '100%', height: '140px', display: 'flex', alignItems: 'flex-end', gap: '1rem', paddingTop: '1rem' }}>
                  <div style={{ flex: 1, background: 'linear-gradient(to top, var(--primary), var(--secondary))', height: '60%', borderRadius: '6px' }}></div>
                  <div style={{ flex: 1, background: 'linear-gradient(to top, var(--primary), var(--secondary))', height: '85%', borderRadius: '6px' }}></div>
                  <div style={{ flex: 1, background: 'linear-gradient(to top, var(--primary), var(--secondary))', height: '45%', borderRadius: '6px' }}></div>
                  <div style={{ flex: 1, background: 'linear-gradient(to top, var(--primary), var(--secondary))', height: '95%', borderRadius: '6px' }}></div>
                  <div style={{ flex: 1, background: 'linear-gradient(to top, var(--primary), var(--secondary))', height: '70%', borderRadius: '6px' }}></div>
                </div>
              </div>

              {/* Activity List Mockup Box */}
              <div className="glass-card bento-item-4" style={{ padding: '1.5rem', background: 'var(--bg-input)' }}>
                <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1rem' }}>Recent Transactions</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span>Grocery Shopping</span>
                    <span style={{ color: 'var(--danger)', fontWeight: 700 }}>-₹2,400</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span>Monthly Salary</span>
                    <span style={{ color: 'var(--success)', fontWeight: 700 }}>+₹1,20,000</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span>Electricity Bill</span>
                    <span style={{ color: 'var(--danger)', fontWeight: 700 }}>-₹3,800</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section id="features" style={{ padding: '5rem 0', borderTop: '1px solid var(--border-glass)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Built for Modern Personal Finance
            </span>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginTop: '0.5rem', letterSpacing: '-0.5px' }}>
              Engineered with TrackFi & Stripe Aesthetics
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginTop: '0.5rem' }}>
              Everything you need to track, budget, and multiply your savings effortlessly.
            </p>
          </div>

          <div className="bento-grid">
            {/* Feature 1 */}
            <motion.div whileHover={{ y: -5 }} className="glass-card bento-item-4" style={{ padding: '2.25rem' }}>
              <div className="brand-icon" style={{ marginBottom: '1.25rem' }}>
                <PieIcon size={22} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Recharts Analytics
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Interactive Pie, Area, and Bar charts giving you crystal clear visibility into category breakdowns.
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div whileHover={{ y: -5 }} className="glass-card bento-item-4" style={{ padding: '2.25rem' }}>
              <div className="brand-icon" style={{ marginBottom: '1.25rem', background: 'linear-gradient(135deg, #00D4FF, #22C55E)' }}>
                <Sparkles size={22} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Dynamic AI Insights Engine
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Automatic spending observations calculating percentage changes and net savings growth in real time.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div whileHover={{ y: -5 }} className="glass-card bento-item-4" style={{ padding: '2.25rem' }}>
              <div className="brand-icon" style={{ marginBottom: '1.25rem', background: 'linear-gradient(135deg, #22C55E, #F59E0B)' }}>
                <Lock size={22} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Bank-Grade Security
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Bcrypt password encryption, stateless JWT authentication, and secure cloud MongoDB storage.
              </p>
            </motion.div>

            {/* Feature 4 */}
            <motion.div whileHover={{ y: -5 }} className="glass-card bento-item-6" style={{ padding: '2.25rem' }}>
              <div className="brand-icon" style={{ marginBottom: '1.25rem', background: 'linear-gradient(135deg, #EF4444, #EC4899)' }}>
                <DollarSign size={22} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Native Indian Rupee (₹) Formatting
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Built ground-up for Indian financial tracking with Indian Rupee formatting and standard category options.
              </p>
            </motion.div>

            {/* Feature 5 */}
            <motion.div whileHover={{ y: -5 }} className="glass-card bento-item-6" style={{ padding: '2.25rem' }}>
              <div className="brand-icon" style={{ marginBottom: '1.25rem', background: 'linear-gradient(135deg, #8B5CF6, #7C5CFF)' }}>
                <Smartphone size={22} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Dark & Light Theme Mode
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                Includes seamless dark and light mode toggle with localStorage persistence across all devices.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. STATISTICS SECTION */}
      <section style={{ padding: '4rem 0', background: 'var(--bg-input)', borderTop: '1px solid var(--border-glass)', borderBottom: '1px solid var(--border-glass)' }}>
        <div className="container">
          <div className="bento-grid">
            <div className="profile-stat-box bento-item-3" style={{ padding: '2rem' }}>
              <div className="profile-stat-val" style={{ color: 'var(--primary)', fontSize: '2.5rem' }}>
                ₹50M+
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                Total Expenses Tracked
              </div>
            </div>

            <div className="profile-stat-box bento-item-3" style={{ padding: '2rem' }}>
              <div className="profile-stat-val" style={{ color: 'var(--secondary)', fontSize: '2.5rem' }}>
                10,000+
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                Active Users
              </div>
            </div>

            <div className="profile-stat-box bento-item-3" style={{ padding: '2rem' }}>
              <div className="profile-stat-val" style={{ color: 'var(--success)', fontSize: '2.5rem' }}>
                99.9%
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                Uptime Guarantee
              </div>
            </div>

            <div className="profile-stat-box bento-item-3" style={{ padding: '2rem' }}>
              <div className="profile-stat-val" style={{ color: '#F59E0B', fontSize: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}>
                4.9 <Star size={24} fill="#F59E0B" />
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                User Rating
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. APP SHOWCASE / ABOUT SECTION */}
      <section id="about" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="bento-grid">
            <div className="bento-item-6" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ color: 'var(--secondary)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                About Vault
              </span>
              <h2 style={{ fontSize: '2.4rem', fontWeight: 800, marginTop: '0.5rem', marginBottom: '1rem', letterSpacing: '-0.5px' }}>
                Designed for Effortless Daily Budget Control
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Vault combines modern glassmorphic aesthetics with fast server analytics to give you real-time financial freedom without complex spreadsheets.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle size={18} style={{ color: 'var(--success)' }} />
                  <span style={{ fontWeight: 600 }}>Instant expense categorization and search filters</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle size={18} style={{ color: 'var(--success)' }} />
                  <span style={{ fontWeight: 600 }}>Live count-up stats and interactive Recharts graphs</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle size={18} style={{ color: 'var(--success)' }} />
                  <span style={{ fontWeight: 600 }}>Smooth Framer Motion interactions and theme toggling</span>
                </div>
              </div>
            </div>

            <div className="bento-item-6">
              <div className="glass-card" style={{ padding: '2rem', background: 'var(--bg-card-glass)' }}>
                <div style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                  ✨ Dynamic AI Budget Summary
                </div>
                <div style={{ background: 'var(--bg-input)', padding: '1.25rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Calculated Net Balance</div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--success)' }}>+₹92,600.00</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ background: 'var(--bg-input)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Income</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--success)' }}>₹1,45,000</div>
                  </div>
                  <div style={{ background: 'var(--bg-input)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Expense</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--danger)' }}>₹52,400</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRICING SECTION */}
      <section id="pricing" style={{ padding: '5rem 0', borderTop: '1px solid var(--border-glass)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Transparent Pricing
            </span>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 800, marginTop: '0.5rem' }}>
              Simple Plans for Every Budget
            </h2>
          </div>

          <div className="bento-grid">
            {/* Plan 1 */}
            <div className="glass-card bento-item-4" style={{ padding: '2.25rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Free Starter</h3>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, margin: '1rem 0', color: 'var(--text-main)' }}>
                ₹0 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ forever</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Ideal for individuals getting started with basic expense tracking.
              </p>
              <button onClick={() => onOpenAuthModal('register')} className="btn-primary" style={{ background: 'var(--bg-input)', color: 'var(--text-main)', boxShadow: 'none' }}>
                Get Started Free
              </button>
            </div>

            {/* Plan 2 - Pro (Popular) */}
            <div
              className="glass-card bento-item-4"
              style={{
                padding: '2.25rem',
                textAlign: 'center',
                border: '2px solid var(--primary)',
                boxShadow: '0 0 30px rgba(124, 92, 255, 0.3)',
                position: 'relative'
              }}
            >
              <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: 'var(--primary-gradient)', color: 'white', fontSize: '0.75rem', fontWeight: 800, padding: '0.25rem 0.85rem', borderRadius: '12px', textTransform: 'uppercase' }}>
                Most Popular
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Pro Analyst</h3>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, margin: '1rem 0', color: 'var(--primary)' }}>
                ₹499 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ month</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Unlimited transactions, AI Insights, Recharts Suite & Export options.
              </p>
              <button onClick={() => onOpenAuthModal('register')} className="btn-primary">
                Upgrade to Pro
              </button>
            </div>

            {/* Plan 3 */}
            <div className="glass-card bento-item-4" style={{ padding: '2.25rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Enterprise</h3>
              <div style={{ fontSize: '2.4rem', fontWeight: 800, margin: '1rem 0', color: 'var(--secondary)' }}>
                ₹1,499 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ month</span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Multi-user family wallets, priority support, and custom data export APIs.
              </p>
              <button onClick={() => onOpenAuthModal('register')} className="btn-primary" style={{ background: 'var(--bg-input)', color: 'var(--text-main)', boxShadow: 'none' }}>
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section id="faq" style={{ padding: '5rem 0', background: 'var(--bg-input)', borderTop: '1px solid var(--border-glass)', borderBottom: '1px solid var(--border-glass)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ color: 'var(--secondary)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Frequently Asked Questions
            </span>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 800, marginTop: '0.5rem' }}>
              Got Questions? We Have Answers.
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              {
                q: 'Is my financial data secure on Vault?',
                a: 'Yes, Vault uses stateless JWT token authentication, Bcrypt password hashing, and encrypted database connections.'
              },
              {
                q: 'Does Vault support Indian Rupee (₹) formatting?',
                a: 'Yes! Vault is built with native support for Indian Rupee currency formatting and standard categories.'
              },
              {
                q: 'How does the AI Insights engine work?',
                a: 'Vault automatically analyzes your monthly transactions, calculates category percentages, net savings growth, and generates real-time budgeting tips.'
              },
              {
                q: 'Can I filter transactions by date or category?',
                a: 'Absolutely. Use the dashboard filter controls to instantly filter by transaction type (Income vs Expense) or category.'
              }
            ].map((faq, index) => (
              <div key={index} className="glass-card" style={{ padding: '1.25rem 1.5rem', cursor: 'pointer' }} onClick={() => toggleFaq(index)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, fontSize: '1.05rem' }}>
                  <span>{faq.q}</span>
                  <ChevronDown size={20} style={{ transform: openFaq === index ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }} />
                </div>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden', marginTop: '0.75rem', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT SECTION */}
      <section id="contact" style={{ padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '640px' }}>
          <div className="glass-card" style={{ padding: '2.5rem', textCenter: 'center' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <Mail size={32} style={{ color: 'var(--primary)', marginBottom: '0.5rem' }} />
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Get in Touch</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '0.25rem' }}>
                Have questions or need assistance? Drop us a message below.
              </p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for contacting Vault support! We will reach out shortly.'); }}>
              <div className="form-group">
                <label className="form-label">Your Email</label>
                <input type="email" className="form-input" placeholder="name@example.com" required />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-input" rows="4" placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className="btn-primary">
                <Send size={18} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer style={{ padding: '3rem 0', borderTop: '1px solid var(--border-glass)', background: 'var(--bg-modal-glass)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div className="nav-brand">
            <div className="brand-icon">
              <Wallet size={20} />
            </div>
            <span>Vault</span>
          </div>

          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} Vault Finance Inc. All rights reserved. Secured by MongoDB & JWT.
          </div>

          <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <a href="#features" style={{ textDecoration: 'none', color: 'inherit' }}>Features</a>
            <a href="#pricing" style={{ textDecoration: 'none', color: 'inherit' }}>Pricing</a>
            <a href="#about" style={{ textDecoration: 'none', color: 'inherit' }}>About</a>
            <a href="#contact" style={{ textDecoration: 'none', color: 'inherit' }}>Contact</a>
            <button onClick={() => onOpenAuthModal('login')} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontWeight: 700 }}>
              Sign In
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
