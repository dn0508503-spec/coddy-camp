import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  Menu,
  Plus,
  Pencil,
  Trash2,
  Search,
  Lock,
  TrendingUp,
  Users,
  BookOpen,
  CreditCard,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../App.jsx';
import Sidebar from '../components/Sidebar.jsx';

export default function Admin() {
  const {
    isAdminAuth,
    setIsAdminAuth,
    courses,
    setCourses,
    groups,
    setGroups,
    students,
    setStudents,
    payments,
    setPayments,
    leads,
  } = useApp();

  // Login state
  const [loginInput, setLoginInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Navigation & UI state
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Barchasi');

  // Modals / Forms state
  const [courseModal, setCourseModal] = useState(null);
  const [groupModal, setGroupModal] = useState(null);
  const [studentModal, setStudentModal] = useState(null);
  const [paymentModal, setPaymentModal] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginInput.trim() === 'salom' && passwordInput === '0000') {
      setIsAdminAuth(true);
      setLoginError('');
    } else {
      setLoginError("Login yoki parol noto'g'ri! (Login: salom, Parol: 0000)");
    }
  };

  if (!isAdminAuth) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          background: 'var(--bg-soft)',
        }}
      >
        <div className="card" style={{ width: '100%', maxWidth: 420, padding: 32 }}>
          <div className="brand-logo" style={{ marginBottom: 20 }}>
            <div className="brand-mark">C</div>
            <div className="brand-text-wrap">
              <span className="brand-name">CoddyCamp</span>
              <span className="brand-sub">ADMIN LOGIN</span>
            </div>
          </div>

          <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>Admin panelga kirish</h1>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 22 }}>
            Tizimga kirish uchun login va parolni kiriting.
          </p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>Login</label>
              <input
                type="text"
                className="form-input"
                placeholder="salom"
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>Parol</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="0000"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#EF4444', fontSize: 13, fontWeight: 600 }}>
                <AlertCircle size={16} />
                <span>{loginError}</span>
              </div>
            )}

            <button type="submit" className="btn-orange" style={{ marginTop: 6 }}>
              <Lock size={17} />
              <span>Kirish</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard Metrics
  const totalIncome = payments
    .filter((p) => p.status === "To'langan" || p.status === 'Qisman to‘langan')
    .reduce((acc, p) => acc + Number(p.amount || 0), 0);

  const unpaidAmount = payments
    .filter((p) => p.status !== "To'langan")
    .reduce((acc, p) => acc + Number(p.amount || 0), 0);

  const monthlyRevenue = [
    { month: 'Avg', val: 65 },
    { month: 'Sen', val: 78 },
    { month: 'Okt', val: 84 },
    { month: 'Noy', val: 92 },
    { month: 'Dek', val: 100 },
  ];

  const enrollmentTrend = [
    { month: 'Avg', count: 24 },
    { month: 'Sen', count: 38 },
    { month: 'Okt', count: 46 },
    { month: 'Noy', count: 55 },
    { month: 'Dek', count: 68 },
  ];

  // CRUD Handlers - Courses
  const saveCourse = (e) => {
    e.preventDefault();
    if (courseModal.id) {
      setCourses((prev) => prev.map((c) => (c.id === courseModal.id ? courseModal : c)));
    } else {
      setCourses((prev) => [{ ...courseModal, id: Date.now().toString() }, ...prev]);
    }
    setCourseModal(null);
  };

  // CRUD Handlers - Groups
  const saveGroup = (e) => {
    e.preventDefault();
    if (groupModal.id) {
      setGroups((prev) => prev.map((g) => (g.id === groupModal.id ? groupModal : g)));
    } else {
      setGroups((prev) => [{ ...groupModal, id: Date.now().toString() }, ...prev]);
    }
    setGroupModal(null);
  };

  // CRUD Handlers - Students
  const saveStudent = (e) => {
    e.preventDefault();
    if (studentModal.id) {
      setStudents((prev) => prev.map((s) => (s.id === studentModal.id ? studentModal : s)));
    } else {
      setStudents((prev) => [{ ...studentModal, id: Date.now().toString() }, ...prev]);
    }
    setStudentModal(null);
  };

  // CRUD Handlers - Payments
  const savePayment = (e) => {
    e.preventDefault();
    if (paymentModal.id) {
      setPayments((prev) => prev.map((p) => (p.id === paymentModal.id ? paymentModal : p)));
    } else {
      setPayments((prev) => [{ ...paymentModal, id: Date.now().toString() }, ...prev]);
    }
    setPaymentModal(null);
  };

  const renderStatusBadge = (status) => {
    if (status === "To'langan" || status === 'Faol' || status === 'Yangi') {
      return <span className="badge badge-success">{status}</span>;
    }
    if (status === 'Qisman to‘langan' || status === 'Qabul ochiq') {
      return <span className="badge badge-warning">{status}</span>;
    }
    return <span className="badge badge-danger">{status}</span>;
  };

  return (
    <div className="admin-layout">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSearchQuery('');
          setStatusFilter('Barchasi');
        }}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="admin-main">
        <div className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setMobileOpen(true)}
              aria-label="Menyu"
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 800 }}>
                {activeTab === 'dashboard' && 'Bosh sahifa (Dashboard)'}
                {activeTab === 'courses' && "Kurslar ro'yxati"}
                {activeTab === 'groups' && "Guruhlar ro'yxati"}
                {activeTab === 'students' && "O'quvchilar ro'yxati"}
                {activeTab === 'payments' && "To'lovlar boshqaruvi"}
              </h1>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                CoddyCamp Akademiya boshqaruv tizimi
              </p>
            </div>
          </div>

          {activeTab === 'courses' && (
            <button
              type="button"
              className="btn-orange"
              onClick={() =>
                setCourseModal({
                  title: '',
                  category: 'Web',
                  description: '',
                  image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
                  price: 800000,
                  duration: '6 oy',
                  age: '10–16 yosh',
                  status: 'Faol',
                })
              }
            >
              <Plus size={17} /> Kurs qo‘shish
            </button>
          )}

          {activeTab === 'groups' && (
            <button
              type="button"
              className="btn-orange"
              onClick={() =>
                setGroupModal({
                  name: '',
                  course: courses[0]?.title || 'Frontend Web Dasturlash',
                  teacher: '',
                  schedule: 'Du-Chor-Ju | 14:00',
                  startDate: '2026-12-20',
                  studentCount: 10,
                  status: 'Faol',
                })
              }
            >
              <Plus size={17} /> Guruh yaratish
            </button>
          )}

          {activeTab === 'students' && (
            <button
              type="button"
              className="btn-orange"
              onClick={() =>
                setStudentModal({
                  fullName: '',
                  phone: '+998 90 ',
                  age: 13,
                  parentPhone: '+998 90 ',
                  course: courses[0]?.title || 'Frontend Web Dasturlash',
                  group: groups[0]?.name || 'FE-104',
                  regDate: new Date().toISOString().slice(0, 10),
                  paymentStatus: "To'langan",
                })
              }
            >
              <Plus size={17} /> O‘quvchi qo‘shish
            </button>
          )}

          {activeTab === 'payments' && (
            <button
              type="button"
              className="btn-orange"
              onClick={() =>
                setPaymentModal({
                  studentName: students[0]?.fullName || '',
                  amount: 850000,
                  date: new Date().toISOString().slice(0, 10),
                  method: 'Payme',
                  status: "To'langan",
                })
              }
            >
              <Plus size={17} /> To‘lov qo‘shish
            </button>
          )}
        </div>

        {/* 1. DASHBOARD */}
        {activeTab === 'dashboard' && (
          <>
            <div className="grid-4" style={{ marginBottom: 24 }}>
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 13 }}>
                  <span>Jami o‘quvchilar</span>
                  <Users size={18} color="var(--primary)" />
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>{students.length}</div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 13 }}>
                  <span>Jami kurslar</span>
                  <BookOpen size={18} color="var(--primary)" />
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>{courses.length}</div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 13 }}>
                  <span>Jami tushum</span>
                  <CreditCard size={18} color="#10B981" />
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, marginTop: 8, color: '#10B981' }}>
                  {totalIncome.toLocaleString('uz-UZ')} so‘m
                </div>
              </div>

              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: 13 }}>
                  <span>To‘lanmagan qarzlar</span>
                  <TrendingUp size={18} color="#EF4444" />
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, marginTop: 8, color: '#EF4444' }}>
                  {unpaidAmount.toLocaleString('uz-UZ')} so‘m
                </div>
              </div>
            </div>

            <div className="grid-2" style={{ marginBottom: 24 }}>
              <div className="card">
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 18 }}>Oylik tushum dinamikasi (%)</h3>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 180, paddingTop: 12 }}>
                  {monthlyRevenue.map((m) => (
                    <div key={m.month} style={{ flex: 1, textAlign: 'center' }}>
                      <div
                        style={{
                          height: `${m.val * 1.4}px`,
                          background: 'var(--primary)',
                          borderRadius: '10px 10px 4px 4px',
                          marginBottom: 8,
                        }}
                      />
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>{m.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 18 }}>O‘quvchilar qo‘shilishi</h3>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 180, paddingTop: 12 }}>
                  {enrollmentTrend.map((e) => (
                    <div key={e.month} style={{ flex: 1, textAlign: 'center' }}>
                      <div
                        style={{
                          height: `${e.count * 2.1}px`,
                          background: 'var(--navy)',
                          borderRadius: '10px 10px 4px 4px',
                          marginBottom: 8,
                        }}
                      />
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
                        {e.month} ({e.count})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid-2">
              <div className="card">
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 14 }}>So‘nggi o‘quvchilar</h3>
                {students.slice(0, 4).map((s) => (
                  <div
                    key={s.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: '1px solid var(--border-color)',
                      fontSize: 14,
                    }}
                  >
                    <div>
                      <strong>{s.fullName}</strong>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.course}</div>
                    </div>
                    {renderStatusBadge(s.paymentStatus)}
                  </div>
                ))}
              </div>

              <div className="card">
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 14 }}>
                  So‘nggi to‘lovlar & Sayt arizalari ({leads.length})
                </h3>
                {payments.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: '1px solid var(--border-color)',
                      fontSize: 14,
                    }}
                  >
                    <div>
                      <strong>{p.studentName}</strong>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.method} • {p.date}</div>
                    </div>
                    <strong>{Number(p.amount).toLocaleString('uz-UZ')} so‘m</strong>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 2. COURSES */}
        {activeTab === 'courses' && (
          <>
            <div style={{ marginBottom: 18, maxWidth: 340, position: 'relative' }}>
              <Search size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: 40, paddingTop: 10, paddingBottom: 10 }}
                placeholder="Kurs nomi bo‘yicha qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Kurs nomi</th>
                    <th>Yo‘nalish</th>
                    <th>Yosh</th>
                    <th>Davomiyligi</th>
                    <th>Narxi</th>
                    <th>Holati</th>
                    <th>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {courses
                    .filter((c) => c.title.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map((c) => (
                      <tr key={c.id}>
                        <td><strong>{c.title}</strong></td>
                        <td>{c.category}</td>
                        <td>{c.age}</td>
                        <td>{c.duration}</td>
                        <td>{Number(c.price).toLocaleString('uz-UZ')} so‘m</td>
                        <td>{renderStatusBadge(c.status)}</td>
                        <td style={{ display: 'flex', gap: 8 }}>
                          <button type="button" className="icon-btn" onClick={() => setCourseModal(c)}>
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => setCourses((prev) => prev.filter((item) => item.id !== c.id))}
                          >
                            <Trash2 size={15} color="#EF4444" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* 3. GROUPS */}
        {activeTab === 'groups' && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Guruh nomi</th>
                  <th>Kurs</th>
                  <th>Ustoz</th>
                  <th>Jadval</th>
                  <th>Boshlanish</th>
                  <th>O‘quvchilar</th>
                  <th>Holati</th>
                  <th>Amallar</th>
                </tr>
              </thead>
              <tbody>
                {groups.map((g) => (
                  <tr key={g.id}>
                    <td><strong>{g.name}</strong></td>
                    <td>{g.course}</td>
                    <td>{g.teacher}</td>
                    <td>{g.schedule}</td>
                    <td>{g.startDate}</td>
                    <td>{g.studentCount} ta</td>
                    <td>{renderStatusBadge(g.status)}</td>
                    <td style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="icon-btn" onClick={() => setGroupModal(g)}>
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => setGroups((prev) => prev.filter((item) => item.id !== g.id))}
                      >
                        <Trash2 size={15} color="#EF4444" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 4. STUDENTS */}
        {activeTab === 'students' && (
          <>
            <div className="filter-bar">
              <div style={{ position: 'relative', minWidth: 280 }}>
                <Search size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: 40, paddingTop: 10, paddingBottom: 10 }}
                  placeholder="F.I.SH yoki telefon raqam..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <select
                className="form-input"
                style={{ width: 210, paddingTop: 10, paddingBottom: 10 }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="Barchasi">Barcha to‘lov holatlari</option>
                <option value="To'langan">To'langan</option>
                <option value="Qisman to‘langan">Qisman to‘langan</option>
                <option value="To‘lanmagan">To‘lanmagan</option>
              </select>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>F.I.SH</th>
                    <th>Telefon</th>
                    <th>Yosh</th>
                    <th>Ota-ona tel</th>
                    <th>Kurs</th>
                    <th>Guruh</th>
                    <th>To‘lov holati</th>
                    <th>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {students
                    .filter((s) => {
                      const mText =
                        s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        s.phone.includes(searchQuery);
                      const mStatus = statusFilter === 'Barchasi' || s.paymentStatus === statusFilter;
                      return mText && mStatus;
                    })
                    .map((s) => (
                      <tr key={s.id}>
                        <td><strong>{s.fullName}</strong></td>
                        <td>{s.phone}</td>
                        <td>{s.age} yosh</td>
                        <td>{s.parentPhone}</td>
                        <td>{s.course}</td>
                        <td>{s.group}</td>
                        <td>{renderStatusBadge(s.paymentStatus)}</td>
                        <td style={{ display: 'flex', gap: 8 }}>
                          <button type="button" className="icon-btn" onClick={() => setStudentModal(s)}>
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => setStudents((prev) => prev.filter((item) => item.id !== s.id))}
                          >
                            <Trash2 size={15} color="#EF4444" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* 5. PAYMENTS */}
        {activeTab === 'payments' && (
          <>
            <div className="filter-bar">
              <div style={{ position: 'relative', minWidth: 280 }}>
                <Search size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className="form-input"
                  style={{ paddingLeft: 40, paddingTop: 10, paddingBottom: 10 }}
                  placeholder="O‘quvchi ismi bo‘yicha qidirish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="pill-group">
                {['Barchasi', "To'langan", 'Qisman to‘langan', 'To‘lanmagan'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`filter-pill ${statusFilter === st ? 'active' : ''}`}
                    onClick={() => setStatusFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>O‘quvchi</th>
                    <th>Summa</th>
                    <th>Sana</th>
                    <th>Usul</th>
                    <th>Holati</th>
                    <th>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  {payments
                    .filter((p) => {
                      const mName = p.studentName.toLowerCase().includes(searchQuery.toLowerCase());
                      const mSt = statusFilter === 'Barchasi' || p.status === statusFilter;
                      return mName && mSt;
                    })
                    .map((p) => (
                      <tr key={p.id}>
                        <td><strong>{p.studentName}</strong></td>
                        <td><strong>{Number(p.amount).toLocaleString('uz-UZ')} so‘m</strong></td>
                        <td>{p.date}</td>
                        <td>{p.method}</td>
                        <td>{renderStatusBadge(p.status)}</td>
                        <td style={{ display: 'flex', gap: 8 }}>
                          <button type="button" className="icon-btn" onClick={() => setPaymentModal(p)}>
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => setPayments((prev) => prev.filter((item) => item.id !== p.id))}
                          >
                            <Trash2 size={15} color="#EF4444" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* COURSE MODAL */}
        {courseModal && (
          <div className="modal-backdrop" onClick={() => setCourseModal(null)}>
            <form className="modal-box" onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800 }}>{courseModal.id ? 'Kursni tahrirlash' : 'Yangi kurs'}</h3>
              <input
                type="text"
                className="form-input"
                placeholder="Kurs nomi"
                value={courseModal.title}
                onChange={(e) => setCourseModal({ ...courseModal, title: e.target.value })}
                required
              />
              <textarea
                rows={3}
                className="form-input"
                placeholder="Kurs tavsifi"
                value={courseModal.description}
                onChange={(e) => setCourseModal({ ...courseModal, description: e.target.value })}
                required
              />
              <input
                type="text"
                className="form-input"
                placeholder="Rasm URL"
                value={courseModal.image}
                onChange={(e) => setCourseModal({ ...courseModal, image: e.target.value })}
                required
              />
              <div className="hero-form-row">
                <input
                  type="number"
                  className="form-input"
                  placeholder="Narxi (so‘m)"
                  value={courseModal.price}
                  onChange={(e) => setCourseModal({ ...courseModal, price: Number(e.target.value) })}
                  required
                />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Davomiyligi (masalan: 6 oy)"
                  value={courseModal.duration}
                  onChange={(e) => setCourseModal({ ...courseModal, duration: e.target.value })}
                  required
                />
              </div>
              <div className="hero-form-row">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Yosh toifasi (10-16 yosh)"
                  value={courseModal.age}
                  onChange={(e) => setCourseModal({ ...courseModal, age: e.target.value })}
                  required
                />
                <select
                  className="form-input"
                  value={courseModal.status}
                  onChange={(e) => setCourseModal({ ...courseModal, status: e.target.value })}
                >
                  <option value="Faol">Faol</option>
                  <option value="Yangi">Yangi</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
                <button type="button" className="btn-outline" onClick={() => setCourseModal(null)}>Bekor qilish</button>
                <button type="submit" className="btn-orange">Saqlash</button>
              </div>
            </form>
          </div>
        )}

        {/* GROUP MODAL */}
        {groupModal && (
          <div className="modal-backdrop" onClick={() => setGroupModal(null)}>
            <form className="modal-box" onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800 }}>{groupModal.id ? 'Guruhni tahrirlash' : 'Yangi guruh'}</h3>
              <input
                type="text"
                className="form-input"
                placeholder="Guruh nomi (masalan: FE-105)"
                value={groupModal.name}
                onChange={(e) => setGroupModal({ ...groupModal, name: e.target.value })}
                required
              />
              <select
                className="form-input"
                value={groupModal.course}
                onChange={(e) => setGroupModal({ ...groupModal, course: e.target.value })}
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.title}>{c.title}</option>
                ))}
              </select>
              <input
                type="text"
                className="form-input"
                placeholder="Ustoz ismi"
                value={groupModal.teacher}
                onChange={(e) => setGroupModal({ ...groupModal, teacher: e.target.value })}
                required
              />
              <input
                type="text"
                className="form-input"
                placeholder="Dars jadvali (Du-Chor-Ju | 15:00)"
                value={groupModal.schedule}
                onChange={(e) => setGroupModal({ ...groupModal, schedule: e.target.value })}
                required
              />
              <div className="hero-form-row">
                <input
                  type="date"
                  className="form-input"
                  value={groupModal.startDate}
                  onChange={(e) => setGroupModal({ ...groupModal, startDate: e.target.value })}
                  required
                />
                <input
                  type="number"
                  className="form-input"
                  placeholder="O‘quvchilar soni"
                  value={groupModal.studentCount}
                  onChange={(e) => setGroupModal({ ...groupModal, studentCount: Number(e.target.value) })}
                  required
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
                <button type="button" className="btn-outline" onClick={() => setGroupModal(null)}>Bekor qilish</button>
                <button type="submit" className="btn-orange">Saqlash</button>
              </div>
            </form>
          </div>
        )}

        {/* STUDENT MODAL */}
        {studentModal && (
          <div className="modal-backdrop" onClick={() => setStudentModal(null)}>
            <form className="modal-box" onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800 }}>{studentModal.id ? 'O‘quvchini tahrirlash' : 'Yangi o‘quvchi'}</h3>
              <input
                type="text"
                className="form-input"
                placeholder="To‘liq ism sharifi"
                value={studentModal.fullName}
                onChange={(e) => setStudentModal({ ...studentModal, fullName: e.target.value })}
                required
              />
              <div className="hero-form-row">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Telefon"
                  value={studentModal.phone}
                  onChange={(e) => setStudentModal({ ...studentModal, phone: e.target.value })}
                  required
                />
                <input
                  type="number"
                  className="form-input"
                  placeholder="Yosh"
                  value={studentModal.age}
                  onChange={(e) => setStudentModal({ ...studentModal, age: Number(e.target.value) })}
                  required
                />
              </div>
              <input
                type="text"
                className="form-input"
                placeholder="Ota-ona telefoni"
                value={studentModal.parentPhone}
                onChange={(e) => setStudentModal({ ...studentModal, parentPhone: e.target.value })}
                required
              />
              <div className="hero-form-row">
                <select
                  className="form-input"
                  value={studentModal.course}
                  onChange={(e) => setStudentModal({ ...studentModal, course: e.target.value })}
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.title}>{c.title}</option>
                  ))}
                </select>
                <select
                  className="form-input"
                  value={studentModal.group}
                  onChange={(e) => setStudentModal({ ...studentModal, group: e.target.value })}
                >
                  {groups.map((g) => (
                    <option key={g.id} value={g.name}>{g.name}</option>
                  ))}
                </select>
              </div>
              <select
                className="form-input"
                value={studentModal.paymentStatus}
                onChange={(e) => setStudentModal({ ...studentModal, paymentStatus: e.target.value })}
              >
                <option value="To'langan">To'langan</option>
                <option value="Qisman to‘langan">Qisman to‘langan</option>
                <option value="To‘lanmagan">To‘lanmagan</option>
              </select>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
                <button type="button" className="btn-outline" onClick={() => setStudentModal(null)}>Bekor qilish</button>
                <button type="submit" className="btn-orange">Saqlash</button>
              </div>
            </form>
          </div>
        )}

        {/* PAYMENT MODAL */}
        {paymentModal && (
          <div className="modal-backdrop" onClick={() => setPaymentModal(null)}>
            <form className="modal-box" onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800 }}>{paymentModal.id ? 'To‘lovni tahrirlash' : 'Yangi to‘lov'}</h3>
              <input
                type="text"
                className="form-input"
                placeholder="O‘quvchi ismi"
                value={paymentModal.studentName}
                onChange={(e) => setPaymentModal({ ...paymentModal, studentName: e.target.value })}
                required
              />
              <div className="hero-form-row">
                <input
                  type="number"
                  className="form-input"
                  placeholder="Summa (so‘m)"
                  value={paymentModal.amount}
                  onChange={(e) => setPaymentModal({ ...paymentModal, amount: Number(e.target.value) })}
                  required
                />
                <input
                  type="date"
                  className="form-input"
                  value={paymentModal.date}
                  onChange={(e) => setPaymentModal({ ...paymentModal, date: e.target.value })}
                  required
                />
              </div>
              <div className="hero-form-row">
                <select
                  className="form-input"
                  value={paymentModal.method}
                  onChange={(e) => setPaymentModal({ ...paymentModal, method: e.target.value })}
                >
                  <option value="Payme">Payme</option>
                  <option value="Click">Click</option>
                  <option value="Uzum Bank">Uzum Bank</option>
                  <option value="Naqd">Naqd</option>
                </select>
                <select
                  className="form-input"
                  value={paymentModal.status}
                  onChange={(e) => setPaymentModal({ ...paymentModal, status: e.target.value })}
                >
                  <option value="To'langan">To'langan</option>
                  <option value="Qisman to‘langan">Qisman to‘langan</option>
                  <option value="To‘lanmagan">To‘lanmagan</option>
                </select>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
                <button type="button" className="btn-outline" onClick={() => setPaymentModal(null)}>Bekor qilish</button>
                <button type="submit" className="btn-orange">Saqlash</button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}