import React, { createContext, useContext, useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Courses from './pages/Courses.jsx';
import Coinshop from './pages/Coinshop.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './pages/Admin.jsx';

export const AppContext = createContext();
export const useApp = () => useContext(AppContext);

const INITIAL_COURSES = [
  {
    id: 'c1',
    title: 'Frontend Web Dasturlash',
    category: 'Web',
    description: 'HTML5, CSS3, JavaScript va React texnologiyalari orqali zamonaviy veb-saytlar yaratishni 0 dan o‘rganing.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    price: 850000,
    duration: '6 oy',
    age: '12–17 yosh',
    status: 'Faol',
  },
  {
    id: 'c2',
    title: 'Python & Sun’iy Intellekt',
    category: 'Backend',
    description: 'Python dasturlash tili, Telegram botlar, ma’lumotlar tahlili va AI asoslarini amaliy loyihalarda o‘zlashtiring.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    price: 900000,
    duration: '7 oy',
    age: '11–16 yosh',
    status: 'Faol',
  },
  {
    id: 'c3',
    title: 'Grafik va UI/UX Dizayn',
    category: 'Dizayn',
    description: 'Figma, Adobe Photoshop va Illustrator dasturlarida brending, mobil ilovalar va veb-interfeyslar dizayni.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80',
    price: 750000,
    duration: '5 oy',
    age: '10–17 yosh',
    status: 'Faol',
  },
  {
    id: 'c4',
    title: 'O‘yinlar yaratish (Roblox & Unity)',
    category: 'GameDev',
    description: '3D o‘yinlar mexanikasi, Lua va C# skriptlari yordamida shaxsiy kompyuter o‘yinlarini ishlab chiqish.',
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=800&q=80',
    price: 800000,
    duration: '6 oy',
    age: '8–14 yosh',
    status: 'Faol',
  },
  {
    id: 'c5',
    title: 'Kompyuter savodxonligi va Scratch',
    category: 'Boshlang‘ich',
    description: 'Bolalar uchun mantiqiy fikrlash, algoritmlar va vizual bloklar orqali ilk dasturiy loyihalar.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    price: 600000,
    duration: '4 oy',
    age: '7–10 yosh',
    status: 'Faol',
  },
  {
    id: 'c6',
    title: 'Kiberxavfsizlik asoslari',
    category: 'Backend',
    description: 'Tarmoq xavfsizligi, axborotni himoya qilish va zamonaviy kiber-tahdidlarga qarshi kurashish.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    price: 950000,
    duration: '6 oy',
    age: '13–18 yosh',
    status: 'Yangi',
  },
];

const INITIAL_GROUPS = [
  { id: 'g1', name: 'FE-104', course: 'Frontend Web Dasturlash', teacher: 'Sardorbek Alimov', schedule: 'Du-Chor-Ju | 15:00', startDate: '2026-01-12', studentCount: 14, status: 'Faol' },
  { id: 'g2', name: 'PY-201', course: 'Python & Sun’iy Intellekt', teacher: 'Madina Karimova', schedule: 'Se-Pay-Sha | 16:30', startDate: '2026-02-03', studentCount: 12, status: 'Faol' },
  { id: 'g3', name: 'UX-108', course: 'Grafik va UI/UX Dizayn', teacher: 'Jasur Toshpo‘latov', schedule: 'Du-Chor-Ju | 10:00', startDate: '2026-02-15', studentCount: 10, status: 'Qabul ochiq' },
];

const INITIAL_STUDENTS = [
  { id: 's1', fullName: 'Azizbek Rahimov', phone: '+998 90 123-45-67', age: 14, parentPhone: '+998 90 987-65-43', course: 'Frontend Web Dasturlash', group: 'FE-104', regDate: '2026-01-10', paymentStatus: 'To‘langan' },
  { id: 's2', fullName: 'Malika Usmonova', phone: '+998 93 456-78-90', age: 13, parentPhone: '+998 93 111-22-33', course: 'Python & Sun’iy Intellekt', group: 'PY-201', regDate: '2026-02-01', paymentStatus: 'Qisman to‘langan' },
  { id: 's3', fullName: 'Javohir Qodirov', phone: '+998 99 765-43-21', age: 15, parentPhone: '+998 99 222-33-44', course: 'Grafik va UI/UX Dizayn', group: 'UX-108', regDate: '2026-02-14', paymentStatus: 'To‘lanmagan' },
  { id: 's4', fullName: 'Sevara Tursunova', phone: '+998 91 333-44-55', age: 12, parentPhone: '+998 91 666-77-88', course: 'Frontend Web Dasturlash', group: 'FE-104', regDate: '2026-01-11', paymentStatus: 'To‘langan' },
];

const INITIAL_PAYMENTS = [
  { id: 'p1', studentName: 'Azizbek Rahimov', amount: 850000, date: '2026-12-01', method: 'Payme', status: 'To‘langan' },
  { id: 'p2', studentName: 'Malika Usmonova', amount: 450000, date: '2026-12-05', method: 'Click', status: 'Qisman to‘langan' },
  { id: 'p3', studentName: 'Javohir Qodirov', amount: 750000, date: '2026-12-08', method: 'Naqd', status: 'To‘lanmagan' },
  { id: 'p4', studentName: 'Sevara Tursunova', amount: 850000, date: '2026-12-10', method: 'Uzum Bank', status: 'To‘langan' },
];

const INITIAL_SHOP = [
  { id: 'm1', title: 'CoddyCamp Brend Xudi (Orange)', category: 'Kiyim', price: 450, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80' },
  { id: 'm2', title: 'Mexanik Gaming Klaviatura RGB', category: 'Gadjetlar', price: 780, image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=600&q=80' },
  { id: 'm3', title: 'Simsiz Quloqchin Pro', category: 'Gadjetlar', price: 620, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80' },
  { id: 'm4', title: 'CoddyCamp Termos & Bloknot', category: 'Aksessuarlar', price: 220, image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80' },
  { id: 'm5', title: 'IT Ryukzak (Noutbuk uchun)', category: 'Aksessuarlar', price: 500, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80' },
  { id: 'm6', title: 'CoddyCamp Futbolka (Oq/To‘q sariq)', category: 'Kiyim', price: 280, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80' },
];

function usePersistedState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
}

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const [theme, setTheme] = usePersistedState('cc_theme', 'light');
  const [isAdminAuth, setIsAdminAuth] = usePersistedState('cc_admin_auth', false);
  const [courses, setCourses] = usePersistedState('cc_courses', INITIAL_COURSES);
  const [groups, setGroups] = usePersistedState('cc_groups', INITIAL_GROUPS);
  const [students, setStudents] = usePersistedState('cc_students', INITIAL_STUDENTS);
  const [payments, setPayments] = usePersistedState('cc_payments', INITIAL_PAYMENTS);
  const [coins, setCoins] = usePersistedState('cc_coins', 1450);
  const [coinHistory, setCoinHistory] = usePersistedState('cc_coin_history', [
    { id: 'h1', title: 'CoddyCamp Stikerlar to‘plami', price: 90, date: '2026-11-28' },
  ]);
  const [leads, setLeads] = usePersistedState('cc_leads', []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const addLead = (lead) => {
    setLeads((prev) => [{ id: Date.now().toString(), date: new Date().toISOString().slice(0, 10), ...lead }, ...prev]);
  };

  const buyShopItem = (item) => {
    if (coins < item.price) return false;
    setCoins((prev) => prev - item.price);
    setCoinHistory((prev) => [
      { id: Date.now().toString(), title: item.title, price: item.price, date: new Date().toISOString().slice(0, 10) },
      ...prev,
    ]);
    return true;
  };

  const value = {
    theme,
    toggleTheme,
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
    shopItems: INITIAL_SHOP,
    coins,
    setCoins,
    coinHistory,
    buyShopItem,
    leads,
    addLead,
  };

  return (
    <AppContext.Provider value={value}>
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/coinshop" element={<Coinshop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
      {!isAdminRoute && <Footer />}
    </AppContext.Provider>
  );
}