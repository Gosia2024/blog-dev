import styles from './my-skills.module.css';

export default function MySkills() {
  return (
    <section id="skills" className={styles.skills}>
      <h2>My Skills</h2>
      <ul className={styles.list}>
        <li>🧪 DevSecOps principles & best practices</li>
        <li>🐧 Linux</li>
        <li>🐳 Docker & containerization</li>
       {/* <li>☸️ Kubernetes basics</li>*/}
        {/*<li>🔐 Security scanning (Snyk, Trivy)</li>*/}
        <li>⚙️ CI/CD pipelines (GitHub Actions)</li>
        <li>☁️ Cloud basics </li>
        {/*<li>🛡️ Monitoring & logging (Prometheus, Grafana)</li>*/}
        {/*<li>📦 Infrastructure as Code (Terraform, Ansible basics)</li>*/}
        <li>💻 Git & GitHub workflow</li>
      </ul>
    </section>
  );
}
