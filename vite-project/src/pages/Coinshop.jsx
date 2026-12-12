import React, { useState } from 'react';
import { Coins, ShoppingBag, CheckCircle2, History } from 'lucide-react';
import { useApp } from '../App.jsx';

export default function Coinshop() {
  const { shopItems, coins, coinHistory, buyShopItem } = useApp();
  const [category, setCategory] = useState('Barchasi');
  const [notice, setNotice] = useState('');

  const categories = ['Barchasi', 'Kiyim', 'Gadjetlar', 'Aksessuarlar'];

  const filtered = shopItems.filter((item) => category === 'Barchasi' || item.category === category);

  const handleBuy = (item) => {
    const ok = buyShopItem(item);
    if (ok) {
      setNotice(`“${item.title}” xarid qilindi!`);
    } else {
      setNotice('Coin yetarli emas. Darslarda faol qatnashib coin to‘plang!');
    }
    setTimeout(() => setNotice(''), 3000);
  };

  return (
    <section className="section">
      <div className="container">
        <div
          className="card"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 36,
            background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--primary-soft) 100%)',
          }}
        >
          <div>
            <span className="section-tag">VIRTUAL AKADEMIYA DO‘KONI</span>
            <h1 className="section-title">CoddyCamp Coinshop</h1>
            <p className="section-subtitle">
              Darslardagi faollik va loyihalar uchun yig‘ilgan coinlarni haqiqiy sovg‘alarga almashtiring.
            </p>
          </div>

          <div
            style={{
              background: 'var(--primary)',
              color: '#fff',
              padding: '18px 26px',
              borderRadius: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              boxShadow: 'var(--shadow-orange)',
            }}
          >
            <Coins size={28} />
            <div>
              <div style={{ fontSize: 12, opacity: 0.9 }}>Joriy balans</div>
              <div style={{ fontSize: 26, fontWeight: 800 }}>{coins} Coin</div>
            </div>
          </div>
        </div>

        {notice && (
          <div
            className="card"
            style={{
              marginBottom: 24,
              padding: '14px 20px',
              borderColor: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontWeight: 700,
            }}
          >
            <CheckCircle2 size={18} color="var(--primary)" />
            <span>{notice}</span>
          </div>
        )}

        <div className="filter-bar">
          <div className="pill-group">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-3" style={{ marginBottom: 56 }}>
          {filtered.map((item) => {
            const canAfford = coins >= item.price;
            return (
              <div className="card course-card" key={item.id}>
                <div className="course-img-wrap">
                  <img src={item.image} alt={item.title} />
                  <span className="course-cat-badge">{item.category}</span>
                </div>
                <div className="course-body">
                  <h3 className="course-title">{item.title}</h3>
                  <div className="course-meta">
                    <span style={{ color: 'var(--text-muted)' }}>Narxi:</span>
                    <span className="course-price" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Coins size={16} /> {item.price} Coin
                    </span>
                  </div>
                  <button
                    type="button"
                    className={canAfford ? 'btn-orange' : 'btn-outline'}
                    style={{ justifyContent: 'center', opacity: canAfford ? 1 : 0.65 }}
                    onClick={() => handleBuy(item)}
                  >
                    <ShoppingBag size={17} />
                    <span>{canAfford ? 'Sotib olish' : 'Coin yetarli emas'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <History size={20} color="var(--primary)" />
            <h3 style={{ fontSize: 20, fontWeight: 800 }}>Xaridlar tarixi</h3>
          </div>
          {coinHistory.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Hali xaridlar amalga oshirilmagan.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {coinHistory.map((h) => (
                <div
                  key={h.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 16px',
                    borderRadius: 12,
                    background: 'var(--bg-soft)',
                    fontSize: 14,
                  }}
                >
                  <strong>{h.title}</strong>
                  <span style={{ color: 'var(--text-muted)' }}>{h.date}</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 800 }}>-{h.price} Coin</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}