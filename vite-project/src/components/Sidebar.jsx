import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  CreditCard,
  LogOut,
  ExternalLink,
  Sun,
  Moon,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../App.jsx';

export default function Sidebar({ activeTab, setActiveTab, mobileOpen, setMobileOpen }) {
  const { setIsAdminAuth, theme, toggleTheme } = useApp();

  const menuItems = [
    { id: 'dashboard', label: 'Bosh sahifa', icon: LayoutDashboard },
    { id: 'courses', label: "Kurslar ro'yxati", icon: BookOpen },
    { id: 'groups', label: "Guruhlar ro'yxati", icon: Users },
    { id: 'students', label: "O'quvchilar ro'yxati", icon: GraduationCap },
    { id: 'payments', label: "To'lovlar", icon: CreditCard },
  ];

  const handleLogout = () => {
    setIsAdminAuth(false);
  };

  return (
    <aside className={`admin-sidebar ${mobileOpen ? 'open' : ''}`}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" className="brand-logo">
            <div className="brand-mark">C</div>
            <div className="brand-text-wrap">
              <span className="brand-name">CoddyCamp</span>
              <span className="brand-sub">ADMIN PANEL</span>
            </div>
          </Link>

          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={() => setMobileOpen(false)}
            aria-label="Yopish"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-nav-list">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`admin-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button type="button" className="btn-outline" onClick={toggleTheme} style={{ justifyContent: 'center' }}>
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          <span>{theme === 'light' ? 'Tungi rejim' : 'Kunduzgi rejim'}</span>
        </button>

        <Link to="/" className="btn-outline" style={{ justifyContent: 'center' }}>
          <ExternalLink size={16} />
          <span>Saytga qaytish</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            padding: '12px 16px',
            borderRadius: 14,
            border: 'none',
            background: 'rgba(239, 68, 68, 0.12)',
            color: '#EF4444',
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer',
          }}
        >
          <LogOut size={17} />
          <span>Chiqish</span>
        </button>
      </div>
    </aside>
  );
}