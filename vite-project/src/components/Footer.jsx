import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: 14 }}>
              <div className="brand-mark">C</div>
              <div className="brand-text-wrap">
                <span className="brand-name">CoddyCamp</span>
                <span className="brand-sub">IT ACADEMY</span>
              </div>
            </Link>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, maxWidth: 320, marginBottom: 18 }}>
              Bolalar va o‘smirlarga zamonaviy dasturlash, dizayn va sun’iy intellekt kasblarini amaliy loyihalar asosida o‘rgatuvchi xalqaro IT akademiya.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <a href="https://t.me" target="_blank" rel="noreferrer" className="icon-btn" aria-label="Telegram">
                <Send size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ fontWeight: 800, marginBottom: 14 }}>Sahifalar</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, color: 'var(--text-muted)' }}>
              <Link to="/">Bosh sahifa</Link>
              <Link to="/courses">Kurslarimiz</Link>
              <Link to="/coinshop">Coinshop</Link>
              <Link to="/about">Biz haqimizda</Link>
              <Link to="/contact">Bog‘lanish</Link>
            </div>
          </div>

          <div>
            <h4 style={{ fontWeight: 800, marginBottom: 14 }}>Yo‘nalishlar</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, color: 'var(--text-muted)' }}>
              <Link to="/courses">Frontend Web Dasturlash</Link>
              <Link to="/courses">Python & Sun’iy Intellekt</Link>
              <Link to="/courses">Grafik va UI/UX Dizayn</Link>
              <Link to="/courses">O‘yinlar yaratish (GameDev)</Link>
            </div>
          </div>

          <div>
            <h4 style={{ fontWeight: 800, marginBottom: 14 }}>Aloqa</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14, color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={16} color="var(--primary)" />
                <span>+99855 055-07-03</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={16} color="var(--primary)" />
                <span>info@coddycamp.uz</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={16} color="var(--primary)" />
                <span>Toshkent sh., Yunusobod va Chilonzor filiallari</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: 22,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: 13,
            color: 'var(--text-muted)',
          }}
        >
          <span>© 2026 CoddyCamp IT Academy. Barcha huquqlar himoyalangan.</span>
          <Link to="/admin" style={{ fontWeight: 600, color: 'var(--primary)' }}>
            Admin panelga kirish →
          </Link>
        </div>
      </div>
    </footer>
  );
}