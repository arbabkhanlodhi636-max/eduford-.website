import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import styles from "./Contact.module.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <PageBanner title="Contact Us" />

      {/* Info Cards */}
      <section className={styles.infoSection}>
        <div className="container">
          <div className={styles.infoGrid}>
            {[
              {
                icon: "📍",
                title: "Our Address",
                lines: ["123 University Avenue", "London, EC1A 1BB, UK"],
              },
              {
                icon: "📞",
                title: "Phone Number",
                lines: ["+44 20 7946 0958", "+44 20 7946 0959"],
              },
              {
                icon: "✉️",
                title: "Email Address",
                lines: ["info@eduford.edu", "admissions@eduford.edu"],
              },
              {
                icon: "🕐",
                title: "Office Hours",
                lines: ["Mon – Fri: 9am – 5pm", "Sat: 10am – 2pm"],
              },
            ].map(({ icon, title, lines }) => (
              <div key={title} className={styles.infoCard}>
                <div className={styles.infoIcon}>{icon}</div>
                <h4>{title}</h4>
                {lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className={styles.formSection}>
        <div className="container">
          <div className={styles.formGrid}>
            {/* Form */}
            <div className={styles.formBox}>
              <p className={styles.tagline}>Get in Touch</p>
              <h2 className="section-title">Send Us a Message</h2>
              {sent ? (
                <div className={styles.successBox}>
                  <span>✅</span>
                  <h3>Message Sent!</h3>
                  <p>
                    Thank you for reaching out. We'll get back to you within 24
                    hours.
                  </p>
                  <button
                    className="btn btn-primary"
                    onClick={() => setSent(false)}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label>Your Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className={styles.field}>
                      <label>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label>Subject</label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="How can we help you?"
                      value={form.subject}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label>Message *</label>
                    <textarea
                      name="message"
                      rows={5}
                      required
                      placeholder="Write your message here..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Map placeholder */}
            <div className={styles.mapBox}>
              <iframe
                title="Eduford Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.0!2d-0.089!3d51.515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMwJzU0LjAiTiAwwrAwNScyMC40Ilc!5e0!3m2!1sen!2suk!4v1234567890"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
