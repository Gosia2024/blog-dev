import styles from './my-project-highlights.module.css';

export default function MyProjectHighlights() {
  const projects = [
    { title: 'V-Server Setup', icon: '🖥️', desc: 'Server configuration', link: 'http://49.13.227.133' },
    { title: 'Baby Tools Shop', icon: '🛍️', desc: 'E-commerce demo', link: 'http://49.13.227.133:8025' }, // ✅ poprawiony port
    { title: 'WordPress', icon: '🌐', desc: 'Website project', link: 'http://49.13.227.133:8080' },
    { title: 'Conduit Container', icon: '⚙️', desc: 'Container setup', link: 'http://49.13.227.133:8888' },
    { title: 'Minecraft Server', icon: '🟢', desc: 'Game server', link: 'http://49.13.227.133:8000' },
    { title: 'Conduit Deployment', icon: '🚀', desc: 'Deployment pipeline', link: 'http://49.13.227.133:8282' },
    { title: 'Juice Shop Meister', icon: '🍹', desc: 'Security training', link: 'http://49.13.227.133:8081' }, // ✅ zamieniony z Baby Tools
    { title: 'Truck Signs API', icon: '🚛', desc: 'API project', link: 'http://49.13.227.133:8020/admin' },
    { title: 'Docusaurus Portfolio', icon: '🦖', desc: 'This portfolio', link: 'http://49.13.227.133' },
  ];


  return (
    <section id="projects" className={styles.projects}>
      <h2>📁 My Project Highlights</h2>
      <p className={styles.subtitle}>
        A selection of projects I worked on during my DevSecOps course.
      </p>

      <div className={styles.grid}>
        {projects.map((p) => (
          <div key={p.title} className={styles.card}>
            <div className={styles.cardInner}>
              <div className={styles.cardFront}>
                <div className={styles.icon}>{p.icon}</div>
                <h3>{p.title}</h3>
              </div>
              <div className={styles.cardBack}>
                <p>{p.desc}</p>
                <a href={p.link} target="_blank" rel="noopener noreferrer">Open</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
