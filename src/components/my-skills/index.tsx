import { useState } from 'react';
import styles from './my-skills.module.css';

export default function MySkills() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const skills = [
    '🧪 DevSecOps principles & best practices',
    '🐧 Linux',
    '🐳 Docker & containerization',
    '⚙️ CI/CD pipelines (GitHub Actions)',
    '☁️ Cloud basics',
    '💻 Git & GitHub workflow',
  ];

  return (
    <section id="skills" className={styles.skills}>
      <h2>My Skills</h2>
      <ul className={styles.list}>
        {skills.map((skill, index) => (
          <li
            key={index}
            onClick={() => setActiveIndex(index === activeIndex ? null : index)}
            className={index === activeIndex ? styles.active : ''}
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
