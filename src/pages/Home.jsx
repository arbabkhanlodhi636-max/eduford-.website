import React from "react";
import { Link } from "react-router-dom";
import styles from "./Home.module.css";

import banner from "../assets/banner.png";
import about from "../assets/about.jpg";
import basketball from "../assets/basketball.png";
import cafeteria from "../assets/cafeteria.png";
import library from "../assets/library.png";
import certificate from "../assets/certificate.jpg";
import london from "../assets/london.png";
import newyork from "../assets/newyork.png";
import washington from "../assets/washington.png";
import user1 from "../assets/user1.jpg";
import user2 from "../assets/user2.jpg";
import banner2 from "../assets/banner2.jpg";

const courses = [
  {
    icon: "💻",
    title: "Web Design",
    desc: "Master modern front-end techniques, HTML5, CSS3, and UI/UX principles.",
  },
  {
    icon: "📱",
    title: "App Development",
    desc: "Build cross-platform mobile apps with React Native and Flutter.",
  },
  {
    icon: "🤖",
    title: "Machine Learning",
    desc: "Dive into AI, neural networks, and predictive models with Python.",
  },
  {
    icon: "📊",
    title: "Data Science",
    desc: "Analyze and visualize data, and turn insights into decisions.",
  },
  {
    icon: "🎨",
    title: "Graphic Design",
    desc: "Create stunning visuals using industry-standard tools.",
  },
  {
    icon: "📈",
    title: "Digital Marketing",
    desc: "SEO, social media, campaigns, and growth hacking strategies.",
  },
];

const testimonials = [
  {
    img: user1,
    name: "Sarah Johnson",
    role: "Alumni, Web Design",
    quote:
      "Eduford gave me the skills and confidence to land my dream job. The mentors are world-class.",
  },
  {
    img: user2,
    name: "James Patel",
    role: "Alumni, Data Science",
    quote:
      "The curriculum is rigorous but rewarding. I felt prepared for every challenge in the industry.",
  },
];

const campuses = [
  { img: london, city: "London", country: "United Kingdom" },
  { img: newyork, city: "New York", country: "United States" },
  { img: washington, city: "Washington", country: "United States" },
];

function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section
        className={styles.hero}
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <span className={styles.badge}>World‑Class Education</span>
          <h1>
            Shape Your Future <br />
            <span>with Eduford</span>
          </h1>
          <p>
            Join thousands of students from around the globe and unlock your
            potential through cutting-edge programs, expert mentors, and a
            vibrant campus community.
          </p>
          <div className={styles.heroCta}>
            <Link to="/course" className="btn btn-primary">
              Explore Courses
            </Link>
            <Link to="/about" className="btn btn-outline">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ── About snippet ── */}
      <section className={styles.aboutSection}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutImage}>
              <img src={about} alt="About Eduford" />
              <div className={styles.aboutBadge}>
                <span className={styles.badgeNumber}>30+</span>
                <span>Years of Excellence</span>
              </div>
            </div>
            <div className={styles.aboutText}>
              <p className={styles.tagline}>Why choose us?</p>
              <h2 className="section-title">
                Providing Quality Education Since 1990
              </h2>
              <p>
                At Eduford, we believe every student deserves access to the best
                education. Our programs blend academic rigor with real-world
                practice, preparing graduates who are ready to lead and
                innovate.
              </p>
              <ul className={styles.checkList}>
                {[
                  "Expert faculty from top institutions",
                  "State-of-the-art facilities",
                  "Strong industry partnerships",
                  "Global campus network",
                ].map((item) => (
                  <li key={item}>
                    <span className={styles.check}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                className="btn btn-primary"
                style={{ marginTop: 28 }}
              >
                Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Courses ── */}
      <section className={styles.coursesSection}>
        <div className="container">
          <div className="text-center">
            <p className={styles.tagline}>What We Offer</p>
            <h2 className="section-title">Our Popular Courses</h2>
            <p className="section-subtitle">
              Explore a range of programs designed by industry experts to help
              you master the skills employers are looking for.
            </p>
          </div>
          <div className={styles.coursesGrid}>
            {courses.map(({ icon, title, desc }) => (
              <div key={title} className={styles.courseCard}>
                <div className={styles.courseIcon}>{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <Link to="/course" className={styles.courseLink}>
                  Learn More <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Campus Life ── */}
      <section className={styles.campusSection}>
        <div className="container">
          <div className="text-center">
            <p className={styles.tagline}>Life at Eduford</p>
            <h2 className="section-title">Vibrant Campus Life</h2>
            <p className="section-subtitle">
              From world-class sports facilities to inspiring libraries and
              gourmet cafeterias — campus life at Eduford is unforgettable.
            </p>
          </div>
          <div className={styles.campusGrid}>
            {[
              { img: basketball, label: "Sports & Recreation" },
              { img: cafeteria, label: "Modern Cafeteria" },
              { img: library, label: "Research Library" },
            ].map(({ img, label }) => (
              <div key={label} className={styles.campusCard}>
                <img src={img} alt={label} />
                <div className={styles.campusOverlay}>
                  <span>{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certificate CTA ── */}
      <section
        className={styles.certSection}
        style={{ backgroundImage: `url(${certificate})` }}
      >
        <div className={styles.certOverlay} />
        <div className={styles.certContent}>
          <h2>Get Your Certification Today</h2>
          <p>
            Our accredited certificates are recognized by leading employers
            worldwide. Take the next step in your career.
          </p>
          <Link to="/course" className="btn btn-primary">
            View Programs
          </Link>
        </div>
      </section>
      {/* ── Stats ── */}
      <section className={styles.stats}>
        <div className="container">
          {[
            { number: "5,000+", label: "Students Enrolled" },
            { number: "200+", label: "Expert Instructors" },
            { number: "50+", label: "Programs Offered" },
            { number: "98%", label: "Graduate Placement" },
          ].map(({ number, label }) => (
            <div key={label} className={styles.statCard}>
              <h3>{number}</h3>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Campus Locations ── */}
      <section className={styles.locationsSection}>
        <div className="container">
          <div className="text-center">
            <p className={styles.tagline}>Global Presence</p>
            <h2 className="section-title">Our Campus Locations</h2>
            <p className="section-subtitle">
              Study in world-class cities. Our campuses provide a rich
              multicultural experience with access to top industries.
            </p>
          </div>
          <div className={styles.locationsGrid}>
            {campuses.map(({ img, city, country }) => (
              <div key={city} className={styles.locationCard}>
                <img src={img} alt={city} />
                <div className={styles.locationInfo}>
                  <h3>{city}</h3>
                  <p>{country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className={styles.testimonialSection}>
        <div className="container">
          <div className="text-center">
            <p className={styles.tagline}>What Students Say</p>
            <h2 className="section-title">Student Testimonials</h2>
          </div>
          <div className={styles.testimonialGrid}>
            {testimonials.map(({ img, name, role, quote }) => (
              <div key={name} className={styles.testimonialCard}>
                <p className={styles.quote}>"{quote}"</p>
                <div className={styles.testimonialAuthor}>
                  <img src={img} alt={name} />
                  <div>
                    <strong>{name}</strong>
                    <span>{role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={styles.ctaSection}>
        <div className="container">
          <h2>Ready to Start Your Journey?</h2>
          <p>
            Applications are now open for the upcoming semester. Limited seats
            available.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Apply Now
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
