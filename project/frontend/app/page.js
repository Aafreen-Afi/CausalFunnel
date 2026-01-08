import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.logo}>Analytics<span className={styles.brandColor}>Pro</span></div>
        <div className={styles.userProfile}>Admin</div>
      </header>
      
      <div className={styles.hero}>
        <h1 className={styles.title}>Project Dashboard</h1>
        <p className={styles.subtitle}>Real-time insights into your user interactions.</p>
      </div>

      <div className={styles.grid}>
        <Link href="/sessions" className={styles.card}>
          <div className={styles.cardIcon}>📊</div>
          <h2>Session Analytics</h2>
          <p>Deep dive into user journeys. Track events, timestamps, and session durations.</p>
          <div className={styles.cardAction}>View Sessions &rarr;</div>
        </Link>
        <Link href="/heatmap" className={styles.card}>
            <div className={styles.cardIcon}>🔥</div>
          <h2>Click Heatmaps</h2>
          <p>Visualize user engagement hotpots. See exactly where users are clicking.</p>
          <div className={styles.cardAction}>Explore Heatmap &rarr;</div>
        </Link>
      </div>
    </main>
  );
}
