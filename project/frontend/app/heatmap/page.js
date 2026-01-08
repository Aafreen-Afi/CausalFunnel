'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Heatmap() {
  const [url, setUrl] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [clicks, setClicks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchHeatmap = async () => {
    if (!url) return;
    setLoading(true);
    try {
      let fetchUrl = `http://localhost:5000/heatmap?page_url=${encodeURIComponent(url)}`;
      if (sessionId) {
          fetchUrl += `&session_id=${encodeURIComponent(sessionId)}`;
      }
      
      const res = await fetch(fetchUrl);
      const data = await res.json();
      if (Array.isArray(data)) {
        setClicks(data);
      } else {
        setClicks([]);
      }
    } catch (err) {
      console.error(err);
      setClicks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
        padding: '2rem', 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        fontFamily: 'system-ui, sans-serif',
        background: '#f8fafc',
        color: '#1a202c'
    }}>
        <div style={{marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
             <div>
                <Link href="/" style={{color: '#718096', textDecoration: 'none', fontWeight: '500', fontSize: '0.9rem'}}>&larr; Dashboard</Link>
                <h1 style={{margin: '0.5rem 0 0 0', fontSize: '1.8rem'}}>Visual Heatmap</h1>
             </div>
             <div style={{background: '#ebf8ff', color: '#2b6cb0', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: '600'}}>
                 {clicks.length} Points
             </div>
        </div>
      
      <div style={{ 
          margin: '0 0 1.5rem 0', 
          display: 'flex', 
          gap: '1rem', 
          background: '#fff',
          padding: '1rem',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0',
          flexWrap: 'wrap'
      }}>
        <input 
          type="text" 
          placeholder="Enter Page URL (e.g. http://localhost:8080/test_page.html)" 
          value={url} 
          onChange={(e) => setUrl(e.target.value)}
          style={{ 
              flex: 2, 
              padding: '0.75rem 1rem', 
              fontSize: '1rem', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              outline: 'none',
              transition: 'border-color 0.2s',
              minWidth: '200px'
          }}
        />
        <input 
          type="text" 
          placeholder="Optional: Session ID" 
          value={sessionId} 
          onChange={(e) => setSessionId(e.target.value)}
          style={{ 
              flex: 1, 
              padding: '0.75rem 1rem', 
              fontSize: '1rem', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px',
              outline: 'none',
              transition: 'border-color 0.2s',
              minWidth: '150px'
          }}
        />
        <button 
          onClick={fetchHeatmap} 
          disabled={loading}
          style={{ 
              padding: '0 1.5rem', 
              fontSize: '1rem', 
              fontWeight: '600', 
              cursor: 'pointer',
              background: '#0070f3',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? 'Processing...' : 'Visualize'}
        </button>
      </div>

      <div style={{ 
        flex: 1, 
        position: 'relative', 
        border: '1px solid #cbd5e1', 
        borderRadius: '12px',
        backgroundColor: '#fff',
        backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        overflow: 'auto', // Changed to auto to enable scrolling
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
      }}>
        {clicks.length === 0 && !loading && (
            <div style={{
                position: 'absolute', 
                top: '50%', 
                left: '50%', 
                transform: 'translate(-50%, -50%)', 
                color: '#a0aec0', 
                textAlign: 'center'
            }}>
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📍</div>
                <p>Enter a URL to see click patterns.</p>
            </div>
        )}

        {clicks.map((click, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: click.x,
              top: click.y,
              width: '24px',
              height: '24px',
              backgroundColor: 'rgba(239, 68, 68, 0.4)',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
              boxShadow: '0 0 10px rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.6)'
            }}
            title={`Session: ${click.session_id}`}
          />
        ))}
      </div>
    </div>
  );
}
