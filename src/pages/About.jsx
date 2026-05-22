import React from "react";
import PageBanner from "../components/PageBanner";
import styles from "./About.module.css";
import about from "../assets/about.jpg";
import user1 from "../assets/user1.jpg";
import user2 from "../assets/user2.jpg";

const team = [
  { img: user1, name: "Dr. Eleanor Chase", role: "Dean of Academics" },
  { img: user2, name: "Prof. Marcus Lee", role: "Head of Technology" },
  { img: user1, name: "Dr. Amara Osei", role: "Director of Research" },
  { img: user2, name: "Dr. Priya Mehta", role: "Student Affairs Director" },
];

const values = [
  {
    icon: "🎯",
    title: "Excellence",
    desc: "We hold ourselves to the highest academic and professional standards.",
  },
  {
    icon: "🌍",
    title: "Inclusion",
    desc: "Diversity of thought and background enriches every classroom.",
  },
  {
    icon: "🔬",
    title: "Innovation",
    desc: "We encourage curiosity and celebrate creative problem-solving.",
  },
  {
    icon: "🤝",
    title: "Community",
    desc: "Strong relationships between students, faculty, and the wider world.",
  },
];

function About() {
  return (
    <>
      <PageBanner title="About Us" />

      {/* Mission */}
      <section className={styles.mission}>
        <div className="container">
          <div className={styles.missionGrid}>
            <div className={styles.missionImg}>
              <img src={about} alt="Eduford campus" />
            </div>
            <div className={styles.missionText}>
              <p className={styles.tagline}>Our Story</p>
              <h2 className="section-title">Building Leaders Since 1990</h2>
              <p>
                Founded in 1990, Eduford University began with a single vision:
                to democratize access to world-class education. Over three
                decades, we have grown from a small institution into a global
                network of campuses with over 5,000 active students and 200
                distinguished faculty members.
              </p>
              <p style={{ marginTop: 14 }}>
                Our multidisciplinary approach blends theoretical foundations
                with industry-grade practical projects. We collaborate with top
                companies to ensure our graduates enter the workforce fully
                prepared.
              </p>
              <div className={styles.missionStats}>
                {[
                  ["30+", "Years"],
                  ["5k+", "Students"],
                  ["98%", "Placement"],
                ].map(([n, l]) => (
                  <div key={l} className={styles.missionStat}>
                    <strong>{n}</strong>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <div className="container">
          <div className="text-center">
            <p className={styles.tagline}>What We Stand For</p>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map(({ icon, title, desc }) => (
              <div key={title} className={styles.valueCard}>
                <div className={styles.valueIcon}>{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={styles.team}>
        <div className="container">
          <div className="text-center">
            <p className={styles.tagline}>The People Behind Eduford</p>
            <h2 className="section-title">Meet Our Leadership</h2>
            <p className="section-subtitle">
              Our leadership team brings together decades of academic expertise
              and industry experience to guide Eduford's vision forward.
            </p>
          </div>
          <div className={styles.teamGrid}>
            {team.map(({ img, name, role }) => (
              <div key={name} className={styles.teamCard}>
                <div className={styles.teamImg}>
                  <img src={img} alt={name} />
                </div>
                <h4>{name}</h4>
                <p>{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
