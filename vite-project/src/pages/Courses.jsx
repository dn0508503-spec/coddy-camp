import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, X, CheckCircle2, Clock, Users } from 'lucide-react';
import { useApp } from '../App.jsx';
import CourseCard from '../components/CourseCard.jsx';

export default function Courses() {
  const { courses, addLead } = useApp();
  const location = useLocation();

  const [category, setCategory] = useState('Barchasi');
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [studentName, setStudentName] = useState('');
  const [studentPhone, setStudentPhone] = useState('+998 ');
  const [enrolled, setEnrolled] = useState(false);

  const categories = ['Barchasi', 'Web', 'Backend', 'Dizayn', 'GameDev', 'Boshlang‘ich'];

  useEffect(() => {
    const id = location.state?.selectedCourseId;
    if (id) {
      const found = courses.find((c) => c.id === id);
      if (found) setSelectedCourse(found);
    }
  }, [location.state, courses]);

  const filteredCourses = courses.filter((c) => {
    const matchCat = category === 'Barchasi' || c.category === category;
    const matchQuery =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQuery;
  });

  const handleEnroll = (e) => {
    e.preventDefault();
    if (!studentName.trim() || !selectedCourse) return;
    addLead({
      name: studentName.trim(),
      phone: studentPhone.trim(),
      region: `Kurs: ${selectedCourse.title}`,
    });
    setEnrolled(true);
    setStudentName('');
    setStudentPhone('+998 ');
    setTimeout(() => {
      setEnrolled(false);
      setSelectedCourse(null);
    }, 1800);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-tag">KURS KATALOGI</span>
            <h1 className="section-title">Barcha dasturlash va IT kurslari</h1>
            <p className="section-subtitle">
              Yo‘nalish, yosh toifasi va kalit so‘zlar bo‘yicha kurslarni tanlang va batafsil ma’lumot oling.
            </p>
          </div>
        </div>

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

          <div style={{ position: 'relative', minWidth: 260 }}>
            <Search
              size={17}
              style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: 40, paddingTop: 11, paddingBottom: 11 }}
              placeholder="Kurs qidirish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 48 }}>
            <h3 style={{ fontWeight: 800, marginBottom: 8 }}>Mos kurs topilmadi</h3>
            <p style={{ color: 'var(--text-muted)' }}>Boshqa filtr yoki kalit so‘z bilan urinib ko‘ring.</p>
          </div>
        ) : (
          <div className="grid-3">
            {filteredCourses.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} onSelect={setSelectedCourse} />
            ))}
          </div>
        )}

        {selectedCourse && (
          <div className="modal-backdrop" onClick={() => setSelectedCourse(null)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span className="section-tag" style={{ marginBottom: 0 }}>
                  {selectedCourse.category}
                </span>
                <button type="button" className="icon-btn" onClick={() => setSelectedCourse(null)}>
                  <X size={18} />
                </button>
              </div>

              <img
                src={selectedCourse.image}
                alt={selectedCourse.title}
                style={{ width: '100%', height: 210, objectFit: 'cover', borderRadius: 16, marginBottom: 18 }}
              />

              <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>{selectedCourse.title}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: 15, marginBottom: 18 }}>{selectedCourse.description}</p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 12,
                  background: 'var(--bg-soft)',
                  padding: 14,
                  borderRadius: 14,
                  marginBottom: 20,
                  fontSize: 13,
                }}
              >
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Yosh</span>
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
                    <Users size={14} color="var(--primary)" /> {selectedCourse.age}
                  </strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Davomiyligi</span>
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
                    <Clock size={14} color="var(--primary)" /> {selectedCourse.duration}
                  </strong>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)', display: 'block' }}>Narxi</span>
                  <strong style={{ color: 'var(--primary)', marginTop: 3, display: 'block' }}>
                    {Number(selectedCourse.price).toLocaleString('uz-UZ')} so‘m/oy
                  </strong>
                </div>
              </div>

              <form onSubmit={handleEnroll} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="O‘quvchi yoki ota-ona ismi"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  required
                />
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+998 90 123-45-67"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  required
                />
                <button type="submit" className="btn-orange">
                  Kursga yozilish
                </button>

                {enrolled && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      color: '#10B981',
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                  >
                    <CheckCircle2 size={18} />
                    <span>Kursga muvaffaqiyatli ro‘yxatdan o‘tildi!</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}