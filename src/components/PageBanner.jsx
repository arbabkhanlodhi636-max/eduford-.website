import React from "react";
import { Link } from "react-router-dom";
import styles from "./PageBanner.module.css";
import bannerBg from "../assets/background.jpg";

function PageBanner({ title, crumb }) {
  return (
    <section
      className={styles.banner}
      style={{ backgroundImage: `url(${bannerBg})` }}
    >
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1>{title}</h1>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span className={styles.sep}>/</span>
          <span className={styles.current}>{crumb || title}</span>
        </nav>
      </div>
    </section>
  );
}

export default PageBanner;
