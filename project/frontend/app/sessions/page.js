'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

export default function Sessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/sessions')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setSessions(data);
        } else {
          setSessions([]);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
             <Link href="/" className={styles.backLink}>&larr; Dashboard</Link>
             <h1 className={styles.title}>All Sessions</h1>
        </div>
        <div className={styles.statBadge}>{sessions.length} Sessions</div>
      </header>

      {loading ? (
        <div className={styles.loading}>Loading data...</div>
      ) : (
          <div className={styles.card}>
            <table className={styles.table}>
                <thead>
                <tr>
                    <th>Session ID</th>
                    <th>Events</th>
                    <th>Started</th>
                    <th>Last Active</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {sessions.map(session => (
                    <tr key={session._id}>
                    <td className={styles.sessionId}>
                        <span className={styles.idBadge}>{session._id.substring(0, 8)}...</span>
                    </td>
                    <td>{session.event_count} actions</td>
                    <td className={styles.meta}>{new Date(session.start_time).toLocaleString()}</td>
                    <td className={styles.meta}>{new Date(session.end_time).toLocaleTimeString()}</td>
                    <td>
                        <Link href={`/sessions/${session._id}`} className={styles.actionBtn}>
                        View Details
                        </Link>
                    </td>
                    </tr>
                ))}
                
                {sessions.length === 0 && (
                    <tr>
                        <td colSpan="6" className={styles.empty}>No sessions found.</td>
                    </tr>
                )}
                </tbody>
            </table>
          </div>
      )}
    </div>
  );
}
