import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Sun, Moon, Menu, X, ShieldCheck } from 'lucide-react';
import { useApp } from '../App.jsx';

export default function Navbar() {
  const { theme, toggleTheme } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/about', label: 'Biz haqimizda' },
    { to: '/courses', label: 'Kurslarimiz' },
    { to: '/coinshop', label: 'Coinshop' },
    { to: '/contact', label: 'Filiallarimiz' },
  ];

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
          <div className="brand-mark">C</div>
          <div className="brand-text-wrap">
            <span className="brand-name">CoddyCamp</span>
            <span className="brand-sub">IT ACADEMY</span>
          </div>
        </Link>

        <div className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="nav-right">
          <div className="nav-phone-block">
            <span className="nav-phone-label">Aloqa uchun</span>
            <span className="nav-phone-number">+99855 055-07-03</span>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label="Mavzuni o‘zgartirish"
            title={theme === 'light' ? 'Tungi rejim' : 'Kunduzgi rejim'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <Link to="/admin" className="btn-navy" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={16} />
            <span>Admin</span>
          </Link>

          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menyu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="card mobile-only"
          style={{
            marginTop: 10,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            padding: 20,
          }}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <div style={{ paddingTop: 8, borderTop: '1px solid var(--border-color)', fontSize: 14, fontWeight: 700 }}>
            Aloqa: +99855 055-07-03
          </div>
        </div>
      )}
    </div>
  );
}