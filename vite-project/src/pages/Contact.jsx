import React, { useState } from 'react';
import { Phone, MapPin, Clock, Send, CheckCircle2} from 'lucide-react';
import { useApp } from '../App.jsx';

export default function Contact() {
  const { addLead } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 9) return;
    addLead({
      name: name.trim(),
      phone: phone.trim(),
      region: message.trim() || 'Aloqa sahifasidan murojaat',
    });
    setSent(true);
    setName('');
    setPhone('+998 ');
    setMessage('');
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tag">BOG‘LANISH</span>
            <h1 className="section-title">Biz bilan bog‘laning</h1>
            <p className="section-subtitle">
              Savollaringiz bormi yoki bepul sinov darsiga yozilmoqchimisiz? Forma orqali xabar qoldiring.
            </p>
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: 48 }}>
          <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Xabar yuborish</h3>
            <input
              type="text"
              className="form-input"
              placeholder="Ismingiz"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="tel"
              className="form-input"
              placeholder="Telefon raqamingiz (+998 90 000-00-00)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <textarea
              rows={4}
              className="form-input"
              placeholder="Xabaringiz yoki qiziqtirgan kurs..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit" className="btn-orange">
              <Send size={17} />
              <span>Xabarni yuborish</span>
            </button>

            {sent && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#10B981', fontWeight: 700, fontSize: 14 }}>
                <CheckCircle2 size={18} />
                <span>Xabaringiz qabul qilindi! Tez orada aloqaga chiqamiz.</span>
              </div>
            )}
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <Phone size={20} color="var(--primary)" />
                <h4 style={{ fontSize: 17, fontWeight: 800 }}>Telefon raqam</h4>
              </div>
              <p style={{ fontSize: 16, fontWeight: 700 }}>+99855 055-07-03</p>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <MapPin size={20} color="var(--primary)" />
                <h4 style={{ fontSize: 17, fontWeight: 800 }}>Filiallarimiz manzillari</h4>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 6 }}>
                • Yunusobod filiali: Amir Temur shoh ko‘chasi, 108-uy
              </p>
              <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                • Chilonzor filiali: Bunyodkor shoh ko‘chasi, 15-kvartal
              </p>
            </div>

            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <Clock size={20} color="var(--primary)" />
                <h4 style={{ fontSize: 17, fontWeight: 800 }}>Ish vaqti va ijtimoiy tarmoqlar</h4>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 12 }}>
                Dushanba – Shanba: 09:00 – 20:00
              </p>
              <div style={{ display: 'flex', gap: 10 }}>
                <a href="https://t.me" target="_blank" rel="noreferrer" className="icon-btn">
                  <Send size={17} />
                </a>
               
               
              </div>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <iframe
            title="CoddyCamp Google Map"
            src="https://www.google.com/maps?q=Tashkent,Uzbekistan&output=embed"
            width="100%"
            height="360"
            style={{ border: 0, display: 'block' }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}