import styles from './header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      {/* 🔹 Wideo w tle */}
      <video
        className={styles.videoBg}
        autoPlay
        muted
        loop
        playsInline
      >
      <source src="./videos/video_black.mp4" type="video/mp4" />

      </video>

      {/* 🔹 Zawartość menu */}
      <div className={styles.content}>
        <div className={styles.brand}>
       <img
  src="./img/logo.png"
  alt="Logo"
  className={`${styles.logo} ${styles.spin}`}
/>
          <span className={styles.title}>My Portfolio</span>
        </div>

        <nav className={styles.nav}>
          <a href="#hero">Home</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
