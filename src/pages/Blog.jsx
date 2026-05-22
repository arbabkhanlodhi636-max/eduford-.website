import React from "react";
import PageBanner from "../components/PageBanner";
import styles from "./Blog.module.css";
import banner2 from "../assets/banner2.jpg";
import about from "../assets/about.jpg";

const posts = [
  {
    img: banner2,
    cat: "Education",
    date: "May 10, 2026",
    title: "5 Trends Shaping Higher Education in 2026",
    excerpt:
      "From AI-powered tutoring to micro-credentials, discover the forces transforming how we learn.",
  },
  {
    img: about,
    cat: "Technology",
    date: "Apr 28, 2026",
    title: "Why Every Student Should Learn to Code",
    excerpt:
      "Coding is the new literacy. Here's why learning to program opens doors across every industry.",
  },
  {
    img: banner2,
    cat: "Career",
    date: "Apr 15, 2026",
    title: "How to Land Your First Tech Job Without a Degree",
    excerpt:
      "Practical steps and portfolio strategies that helped our graduates break into the industry fast.",
  },
  {
    img: about,
    cat: "Campus Life",
    date: "Mar 30, 2026",
    title: "The Benefits of Study Abroad Programs",
    excerpt:
      "Our students share transformative experiences from campuses in London, New York, and Washington DC.",
  },
  {
    img: banner2,
    cat: "Research",
    date: "Mar 12, 2026",
    title: "Eduford Lab Publishes Breakthrough AI Paper",
    excerpt:
      "Our machine learning research team achieves state-of-the-art results in natural language reasoning.",
  },
  {
    img: about,
    cat: "Student",
    date: "Feb 27, 2026",
    title: "From Student to CEO: Alumni Success Stories",
    excerpt:
      "Meet eight Eduford graduates who founded companies, led teams, and changed industries worldwide.",
  },
];

function Blog() {
  return (
    <>
      <PageBanner title="Our Blog" />

      <section className={styles.blogSection}>
        <div className="container">
          <div className={styles.grid}>
            {posts.map(({ img, cat, date, title, excerpt }) => (
              <article key={title} className={styles.card}>
                <div className={styles.cardImg}>
                  <img src={img} alt={title} />
                  <span className={styles.cat}>{cat}</span>
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.date}>📅 {date}</p>
                  <h3>{title}</h3>
                  <p className={styles.excerpt}>{excerpt}</p>
                  <a href="#" className={styles.readMore}>
                    Read More <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Blog;
