import { useEffect, useRef } from 'react';
import styles from './my-project-highlights.module.css';

export default function MyProjectHighlights() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5; // slower playback
    }
  }, []);

  return (
    <section id="projects" className={styles.projects}>
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className={styles.video}
      >
        <source src="/videos/video.mp4" type="video/mp4" />
      </video>

      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h2>📁 My Project Highlights</h2>
        <p>Here are some of the projects I worked on during my DevSecOps course.</p>
        <div className={styles.links}>
          <a href="#">💻 V-Server Setup</a>
          <a href="#">🛍️ Baby Tools Shop</a>
          <a href="#">🌐 Wordpress</a>
          <a href="#">⚙️ Conduit Container</a>
          <a href="#">🟩 Minecraft-Server</a>
          <a href="#">🚀 Conduit Deployment</a>
          <a href="#">🍹 Juice Shop Meister</a>
          <a href="#">🚛 Truck Signs API</a>
          <a href="#">🦖 Docusaurus-Portfolio</a>
        </div>
      </div>
    </section>
  );
}
