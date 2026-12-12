import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Laptop,
  Gamepad2,
  Code2,
  Sparkles,
  Users,
  Award,
  MapPin,
  ChevronDown,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { useApp } from '../App.jsx';
import CourseCard from '../components/CourseCard.jsx';

const TEACHERS = [
  {
    name: 'Muhammad Bobur',
    role: 'Veb-dasturlash bo‘yicha mentor',
    avatar: 'https://optim.tildacdn.net/tild6338-3434-4339-a433-636131656238/-/resize/598x/-/format/webp/Group_2085663435-min.png.webp',
  },
  {
    name: 'Elbek',
    role: 'Veb-dasturlash bo‘yicha mentor',
    avatar: 'https://i.pinimg.com/736x/6c/d2/23/6cd223d99aa6764c4bc3946be4717e55.jpg',
  },
  {
    name: 'Gulnoza',
    role: 'Lead UI/UX & Brand Designer',
    avatar: 'https://optim.tildacdn.net/tild6437-3635-4932-b361-343736366138/-/resize/598x/-/format/webp/Group_2085663444-min.png.webp',
  },
];

const REVIEWS = [
  {
    name: 'Dilnoza Rustamova (Ona)',
    text: 'O‘g‘lim 3 oy ichida o‘zining ilk veb-saytlari va mini-o‘yinlarini yaratdi. Ustozlar bolalar bilan juda samimiy va professional ishlaydi.',
    rating: 5,
  },
  {
    name: 'Timur Baxtiyorov (O‘quvchi, 14 yosh)',
    text: 'Darslar zerikarli emas, har darsda yangi loyiha qilamiz. To‘plagan coinlarimga CoddyCamp Coinshop’dan quloqchin oldim!',
    rating: 5,
  },
  {
    name: 'Shahzod Olimov (Ota)',
    text: 'Har bir dars natijasi ko‘rinib turibdi. Farzandim bo‘sh vaqtini telefonda emas, foydali dasturlash bilan o‘tkazyapti.',
    rating: 5,
  },
];

const FAQS = [
  {
    q: 'Dasturlashni 0 dan boshlayotgan bolalar ham kira oladimi?',
    a: 'Ha, albatta! Kurslarimiz boshlang‘ich bilimsiz o‘quvchilar uchun bosqichma-bosqich, tushunarli va amaliy tarzda tuzilgan.',
  },
  {
    q: 'Noutbuk olib kelish shartmi?',
    a: 'Akademiyamizdagi barcha dars xonalari zamonaviy kompyuterlar bilan jihozlangan, biroq uy vazifalari uchun uyda kompyuter yoki noutbuk bo‘lishi tavsiya etiladi.',
  },
  {
    q: 'CoddyCamp Coin nima va uni qanday to‘plash mumkin?',
    a: 'Faol ishtirok, uy vazifalarini o‘z vaqtida topshirish va loyihalarda qatnashish orqali o‘quvchilar virtual coinlar to‘plab, Coinshop’da sovg‘alarga almashtiradi.',
  },
];

export default function Home() {
  const { courses, addLead } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [region, setRegion] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 9) return;
    addLead({
      name: name.trim(),
      phone: phone.trim(),
      region: region || 'Toshkent sh.',
    });
    setSubmitted(true);
    setName('');
    setPhone('+998 ');
    setRegion('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <motion.div
            className="hero-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div>
              <h1 className="hero-title">
                Farzandingizga
                <br />
                kelajak kasblarini
                <br />
                o‘rgatamiz!
                <span className="hero-inline-badges">
                  <span className="hero-mini-badge">
                    <Laptop size={21} />
                  </span>
                  <span className="hero-mini-badge soft">
                    <Gamepad2 size={21} />
                  </span>
                </span>
              </h1>

              <form className="hero-form" onSubmit={handleHeroSubmit}>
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
                  placeholder="+998 00-000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <div className="hero-form-row">
                  <select
                    className="form-input"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    <option value="">Hududingizni tanlang</option>
                    <option value="Toshkent — Yunusobod">Toshkent — Yunusobod</option>
                    <option value="Toshkent — Chilonzor">Toshkent — Chilonzor</option>
                    <option value="Toshkent — Sergeli">Toshkent — Sergeli</option>
                    <option value="Samarqand">Samarqand</option>
                  </select>

                  <button type="submit" className="btn-orange">
                    Ro‘yxatdan o‘tish
                  </button>
                </div>

                {submitted && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      color: '#10B981',
                      fontWeight: 700,
                      fontSize: 14,
                      marginTop: 4,
                    }}
                  >
                    <CheckCircle2 size={18} />
                    <span>Arizangiz qabul qilindi! Tez orada bog‘lanamiz.</span>
                  </div>
                )}
              </form>
            </div>

            <div className="hero-visual">
              <svg className="hero-ribbon-svg" viewBox="0 0 500 500" fill="none">
                <path
                  d="M270 15C270 15 120 120 135 230C150 340 350 250 385 350C420 450 240 480 240 480"
                  stroke="#FF5520"
                  strokeWidth="44"
                  strokeLinecap="round"
                />
                <path
                  d="M360 190C430 220 455 310 390 385C335 445 250 420 250 420"
                  stroke="#C6F832"
                  strokeWidth="36"
                  strokeLinecap="round"
                />
              </svg>

              <img
                src="https://optim.tildacdn.net/tild3834-3436-4465-a131-626431373761/-/resize/532x/-/format/webp/bolakay-min.png.webp"
                alt="CoddyCamp o‘quvchisi"
                className="hero-student-img"
              />

              <span className="lime-pill p1">Jamoada ishlash</span>
              <span className="lime-pill p2">Mantiqiy va kreativ fikrlash</span>
              <span className="lime-pill p3">Ishonch bilan gapirish</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">OMMABOP KURSLAR</span>
              <h2 className="section-title">Eng talabgir IT yo‘nalishlar</h2>
              <p className="section-subtitle">
                7 yoshdan 18 yoshgacha bo‘lgan o‘quvchilar uchun amaliy loyihalar asosida tuzilgan dasturlar.
              </p>
            </div>
            <Link to="/courses" className="btn-outline">
              Barcha kurslarni ko‘rish →
            </Link>
          </div>

          <div className="grid-3">
            {courses.slice(0, 3).map((course, idx) => (
              <CourseCard
                key={course.id}
                course={course}
                index={idx}
                onSelect={() => navigate('/courses', { state: { selectedCourseId: course.id } })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why CoddyCamp & Stats */}
      <section className="section" style={{ background: 'var(--bg-soft)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">NEGA AYNAN CODDYCAMP?</span>
              <h2 className="section-title">Zamonaviy ta’lim metodikasi</h2>
            </div>
          </div>

          <div className="grid-4" style={{ marginBottom: 44 }}>
            {[
              { icon: Code2, title: '80% Amaliyot', desc: 'Har darsda real kod, sayt, o‘yin yoki dizayn loyihasi yaratiladi.' },
              { icon: Sparkles, title: 'Coinshop tizimi', desc: 'Faol o‘quvchilar coin yig‘ib, qimmatbaho sovg‘alarga almashtiradi.' },
              { icon: Users, title: 'Kichik guruhlar', desc: 'Har bir o‘quvchiga individual yondashuv va mentor yordami.' },
              { icon: Award, title: 'Sertifikat va Portfolio', desc: 'Kurs yakunida tayyor loyihalar portfoliosi va rasmiy sertifikat.' },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div className="card" key={idx}>
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 14,
                      background: 'var(--primary-soft)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 16,
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="stats-banner">
            <div className="stat-item">
              <h3>3 500+</h3>
              <p>Bitiruvchi va faol o‘quvchilar</p>
            </div>
            <div className="stat-item">
              <h3>18+</h3>
              <p>Amaliy IT va dizayn kurslari</p>
            </div>
            <div className="stat-item">
              <h3>45+</h3>
              <p>Tajribali mentor va ustozlar</p>
            </div>
            <div className="stat-item">
              <h3>6 ta</h3>
              <p>Zamonaviy o‘quv filiallari</p>
            </div>
          </div>
        </div>
      </section>

      {/* Teachers */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">USTOZLAR JAMOASI</span>
              <h2 className="section-title">Amaliyotchi mentorlarimiz</h2>
            </div>
          </div>

          <div className="grid-3">
            {TEACHERS.map((t, i) => (
              <div className="card" key={i} style={{ textAlign: 'center' }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    margin: '0 auto 14px',
                    border: '3px solid var(--primary)',
                  }}
                />
                <h3 style={{ fontSize: 19, fontWeight: 800 }}>{t.name}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 4 }}>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials, Branches, FAQ & Contact CTA */}
      <section className="section" style={{ background: 'var(--bg-soft)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">FIKRLAR</span>
              <h2 className="section-title">Ota-onalar va o‘quvchilar fikri</h2>
            </div>
          </div>

          <div className="grid-3" style={{ marginBottom: 60 }}>
            {REVIEWS.map((r, i) => (
              <div className="card" key={i}>
                <div style={{ display: 'flex', gap: 4, color: '#F59E0B', marginBottom: 12 }}>
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star key={idx} size={16} fill="#F59E0B" />
                  ))}
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-main)', marginBottom: 14 }}>“{r.text}”</p>
                <strong style={{ fontSize: 14, color: 'var(--primary)' }}>{r.name}</strong>
              </div>
            ))}
          </div>

          <div className="section-header">
            <div>
              <span className="section-tag">FILIALLAR VA FAQ</span>
              <h2 className="section-title">Bizning manzillar va ko‘p beriladigan savollar</h2>
            </div>
          </div>

          <div className="grid-2">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { title: 'Yunusobod filiali', addr: 'Amir Temur shoh ko‘chasi, 108-uy', time: '09:00 – 20:00' },
                { title: 'Chilonzor filiali', addr: 'Bunyodkor shoh ko‘chasi, 15-kvartal', time: '09:00 – 20:00' },
              ].map((b, idx) => (
                <div className="card" key={idx}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <MapPin size={18} color="var(--primary)" />
                    <h4 style={{ fontSize: 17, fontWeight: 800 }}>{b.title}</h4>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>{b.addr}</p>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>Ish vaqti: {b.time}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className="card" key={idx} style={{ padding: 18 }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-main)',
                        fontWeight: 700,
                        fontSize: 15,
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s',
                        }}
                      />
                    </button>
                    {isOpen && (
                      <p style={{ marginTop: 10, fontSize: 14, color: 'var(--text-muted)' }}>{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="card"
            style={{
              marginTop: 48,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 20,
              padding: 32,
            }}
          >
            <div>
              <h3 style={{ fontSize: 24, fontWeight: 800 }}>Bepul sinov darsiga yoziling!</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>
                Mutaxassislarimiz sizga mos yo‘nalish va guruhni tanlashga yordam beradi.
              </p>
            </div>
            <Link to="/contact" className="btn-orange">
              Bog‘lanish sahifasiga o‘tish
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}