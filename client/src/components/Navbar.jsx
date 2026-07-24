import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LayoutDashboard, User as UserIcon, LogOut, Wallet, Sun, Moon, LogIn, UserPlus } from 'lucide-react';

const Navbar = ({ onOpenAuthModal }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="navbar"
    >
      <div className="navbar-container">
        <Link to="/" className="nav-brand">
          <div className="brand-icon">
            <Wallet size={22} />
          </div>
          <span>Vault</span>
        </Link>

        {user ? (
          // Logged In Navigation Links
          <div className="nav-links">
            <Link
              to="/"
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/profile"
              className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}
            >
              <UserIcon size={18} />
              <span>Profile ({user.username})</span>
            </Link>

            {/* Theme Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              className="theme-toggle-btn"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun size={18} style={{ color: '#F59E0B' }} /> : <Moon size={18} style={{ color: '#6366F1' }} />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={logout}
              className="btn-logout"
              title="Logout"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </motion.button>
          </div>
        ) : (
          // TrackFi / Linear Style Public Landing Navigation
          <div className="nav-links">
            <a href="#features" className="nav-link">
              <span>Features</span>
            </a>
            <a href="#pricing" className="nav-link">
              <span>Pricing</span>
            </a>
            <a href="#about" className="nav-link">
              <span>About</span>
            </a>
            <a href="#contact" className="nav-link">
              <span>Contact</span>
            </a>

            {/* Theme Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              className="theme-toggle-btn"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun size={18} style={{ color: '#F59E0B' }} /> : <Moon size={18} style={{ color: '#6366F1' }} />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenAuthModal('login')}
              className="nav-link"
              style={{ background: 'transparent', cursor: 'pointer', fontWeight: 600 }}
            >
              <LogIn size={18} />
              <span>Login</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenAuthModal('register')}
              className="btn-add"
              style={{ padding: '0.55rem 1.15rem', fontSize: '0.9rem' }}
            >
              <UserPlus size={18} />
              <span>Get Started</span>
            </motion.button>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
