import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Lightbulb, Trophy, Users } from 'lucide-react';

export default function About() {
  const milestones = [
    { year: '2021', title: 'Akademiya asos solindi', desc: 'Ilk guruhlar va dasturlash bo‘yicha amaliy darslar yo‘lga qo‘yildi.' },
    { year: '2023', title: 'Coinshop va gamifikatsiya', desc: 'O‘quvchilar motivatsiyasini oshirish uchun virtual coin va sovg‘alar tizimi joriy etildi.' },
    { year: '2026', title: '6 ta zamonaviy filial', desc: '3 500 dan ortiq o‘quvchilar va yangi AI, Web hamda GameDev yo‘nalishlari.' },
  ];

  return (
    <main>
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid-2"
            style={{ alignItems: 'center' }}
          >
            <div>
              <span className="section-tag">BIZ HAQIMIZDA</span>
              <h1 className="section-title" style={{ fontSize: 'clamp(30px, 4vw, 46px)' }}>
                Bolalar va yoshlar uchun xalqaro IT akademiya
              </h1>
              <p className="section-subtitle" style={{ marginTop: 14 }}>
                CoddyCamp — bu shunchaki dasturlash kurslari emas. Biz o‘quvchilarga mantiqiy fikrlash, jamoada ishlash, nutq madaniyati va real loyihalar yaratish ko‘nikmalarini beramiz.
              </p>
            </div>

            <img
              src="https://static.tildacdn.one/tild6633-6231-4532-b035-313035353462/noroot.png"
              alt="CoddyCamp jamoasi va o‘quvchilar"
              style={{ width: '100%', height: 340, objectFit: 'cover', borderRadius: 28, boxShadow: 'var(--shadow-md)' }}
            />
          </motion.div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-soft)' }}>
        <div className="container">
          <div className="grid-3" style={{ marginBottom: 44 }}>
            <div className="card">
              <div style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <Target size={22} />
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Missiyamiz</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                Har bir bolaga o‘z salohiyatini IT va raqamli texnologiyalar orqali ro‘yobga chiqarishga yordam berish.
              </p>
            </div>

            <div className="card">
              <div style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <Eye size={22} />
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Vizionimiz</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                Markaziy Osiyoda bolalar va o‘smirlar IT ta’limi bo‘yicha eng ishonchli va innovatsion akademiyaga aylanish.
              </p>
            </div>

            <div className="card">
              <div style={{ width: 46, height: 46, borderRadius: 14, background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <Lightbulb size={22} />
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Metodika</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                Quruq nazariyasiz, o‘yinlashtirilgan (gamified) darslar va har modul oxirida tayyor portfolio loyihalari.
              </p>
            </div>
          </div>

          <div className="stats-banner">
            <div className="stat-item">
              <h3>3 500+</h3>
              <p>O‘quvchilar</p>
            </div>
            <div className="stat-item">
              <h3>120+</h3>
              <p>Yakunlangan loyihalar</p>
            </div>
            <div className="stat-item">
              <h3>96%</h3>
              <p>Ota-onalar tavsiyasi</p>
            </div>
            <div className="stat-item">
              <h3>45+</h3>
              <p>Mentorlar</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">RIVOJLANISH TARIXI VA YUTUQLAR</span>
              <h2 className="section-title">Bizning bosib o‘tgan yo‘limiz</h2>
            </div>
          </div>

          <div className="grid-3">
            {milestones.map((m, i) => (
              <div className="card" key={i}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--primary)', fontWeight: 800, fontSize: 22, marginBottom: 8 }}>
                  <Trophy size={20} />
                  <span>{m.year}</span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>{m.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>{m.desc}</p>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 16 }}>
            <Users size={28} color="var(--primary)" />
            <div>
              <h4 style={{ fontWeight: 800, fontSize: 17 }}>O‘quvchilar yutuqlari</h4>
              <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                Bitiruvchilarimiz respublika va xalqaro hackathonlarda, veb-dizayn va o‘yin ishlab chiqish tanlovlarida sovrinli o‘rinlarni egallab kelmoqda.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}