import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';

export default function CourseCard({ course, onSelect, index = 0 }) {
  return (
    <motion.div
      className="card course-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
    >
      <div className="course-img-wrap">
        <img src={course.image} alt={course.title} />
        <span className="course-age-badge">{course.age}</span>
        <span className="course-cat-badge">{course.category}</span>
      </div>

      <div className="course-body">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-desc">{course.description}</p>

        <div className="course-meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)' }}>
            <Clock size={15} color="var(--primary)" />
            {course.duration}
          </span>
          <span className="course-price">{Number(course.price).toLocaleString('uz-UZ')} so‘m/oy</span>
        </div>

        <button type="button" className="btn-orange" onClick={() => onSelect(course)}>
          <span>Batafsil va yozilish</span>
          <ArrowRight size={17} />
        </button>
      </div>
    </motion.div>
  );
}