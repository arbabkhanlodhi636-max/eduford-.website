import React, { useState } from 'react'
import PageBanner from '../components/PageBanner'
import styles from './Course.module.css'
import { Link } from 'react-router-dom'

const categories = ['All', 'Tech', 'Design', 'Business', 'Science']

const courses = [
  { cat: 'Tech',     icon: '💻', title: 'Full Stack Web Development', duration: '6 months', level: 'Beginner',     price: '$49', desc: 'Build modern, responsive web apps with React, Node.js, and databases.' },
  { cat: 'Tech',     icon: '📱', title: 'Mobile App Development',     duration: '5 months', level: 'Intermediate', price: '$44', desc: 'Create cross-platform apps for iOS and Android using React Native.'     },
  { cat: 'Tech',     icon: '🤖', title: 'Machine Learning & AI',      duration: '8 months', level: 'Advanced',     price: '$69', desc: 'Master AI fundamentals, neural networks, and model deployment.'          },
  { cat: 'Science',  icon: '📊', title: 'Data Science Bootcamp',      duration: '7 months', level: 'Intermediate', price: '$59', desc: 'Learn data wrangling, visualization, and predictive analytics.'           },
  { cat: 'Design',   icon: '🎨', title: 'UI/UX Design Mastery',       duration: '4 months', level: 'Beginner',     price: '$34', desc: 'Design intuitive interfaces using Figma, user research, and prototyping.' },
  { cat: 'Design',   icon: '✏️', title: 'Graphic Design Essentials',  duration: '3 months', level: 'Beginner',     price: '$29', desc: 'Learn Adobe Suite, typography, branding, and layout design.'             },
  { cat: 'Business', icon: '📈', title: 'Digital Marketing Pro',      duration: '4 months', level: 'Beginner',     price: '$37', desc: 'SEO, SEM, social media strategy, analytics, and campaign management.'     },
  { cat: 'Business', icon: '💼', title: 'Business Administration',    duration: '12 months',level: 'Intermediate', price: '$89', desc: 'Comprehensive MBA-style program covering strategy, finance, and leadership.' },
  { cat: 'Science',  icon: '🔬', title: 'Cybersecurity Fundamentals', duration: '6 months', level: 'Intermediate', price: '$54', desc: 'Network security, ethical hacking, and threat analysis techniques.'        },
]

function Course() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? courses : courses.filter(c => c.cat === active)

  return (
    <>
      <PageBanner title="Our Courses" />

      <section className={styles.courseSection}>
        <div className="container">
          {/* Filter tabs */}
          <div className={styles.filters}>
            {categories.map(cat => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${active === cat ? styles.activeFilter : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {filtered.map(({ icon, title, duration, level, price, desc }) => (
              <div key={title} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.icon}>{icon}</span>
                  <span className={styles.level}>{level}</span>
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className={styles.cardMeta}>
                  <span>⏱ {duration}</span>
                  <strong>{price}</strong>
                </div>
                <Link to="/contact" className={styles.enrollBtn}>Enroll Now</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Course
