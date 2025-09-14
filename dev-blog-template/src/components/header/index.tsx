import styles from './header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      {/* Left: Logo and site title */}
      <div className={styles.brand}>
        <img src="./img/logo.png" alt="Logo" className={styles.logo} />
        <span className={styles.title}>My Portfolio</span>
      </div>

      {/* Center: Navigation links */}
      <nav className={styles.nav}>
        <a href="#hero">Home</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* Right: Optional section (e.g. GitHub icon or theme toggle) */}
      <div className={styles.right}></div>
    </header>
  );
}
