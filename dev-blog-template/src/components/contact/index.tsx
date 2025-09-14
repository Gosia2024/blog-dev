import styles from './contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      {/* Background video */}
      <video autoPlay muted loop playsInline className={styles.video}>
        <source src="./videos/silver.mp4" type="video/mp4" />
      </video>

      {/* Content on top */}
      <div className={styles.content}>
        <h2>Contact</h2>
        <p>If you want to get in touch, feel free to reach out via email or LinkedIn.</p>
        <div className={styles.links}>
          <a href="mailto:youremail@example.com">📧 Email</a>
          <a href="https://www.linkedin.com/in/yourprofile" target="_blank">💼 LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
