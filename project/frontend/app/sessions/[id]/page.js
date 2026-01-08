'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function SessionDetails() {
  const { id } = useParams();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/sessions/${id}`)
        .then(res => res.json())
        .then(data => {
            if (Array.isArray(data)) {
                setEvents(data);
            } else {
                setEvents([]);
            }
        })
        .catch(err => console.error(err));
    }
  }, [id]);

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
        <header style={{marginBottom: '2rem'}}>
            <Link href="/sessions" style={{color: '#718096', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500'}}>&larr; Back to Sessions</Link>
            <h1 style={{marginTop: '0.5rem', marginBottom: '0.5rem', color: '#1a202c'}}>Session Timeline</h1>
            <p style={{fontFamily: 'monospace', color: '#718096', background: '#f7fafc', padding: '0.5rem', borderRadius: '4px', display: 'inline-block'}}>{id}</p>
        </header>

      <div style={{position: 'relative', borderLeft: '2px solid #e2e8f0', paddingLeft: '2rem'}}>
        {events.map((event, index) => (
          <div key={index} style={{marginBottom: '2rem', position: 'relative'}}>
            {/* Timeline Dot */}
            <div style={{
                position: 'absolute', 
                left: '-2.6rem', 
                top: '0', 
                width: '1.2rem', 
                height: '1.2rem', 
                borderRadius: '50%', 
                background: event.event_type === 'click' ? '#f56565' : '#4299e1',
                border: '4px solid #fff',
                boxShadow: '0 0 0 1px #e2e8f0'
            }}></div>

            <div style={{
                background: '#fff', 
                border: '1px solid #e2e8f0', 
                borderRadius: '8px', 
                padding: '1.5rem',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
            }}>
                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
                    <span style={{
                        fontWeight: '700', 
                        fontSize: '0.9rem', 
                        textTransform: 'uppercase', 
                        letterSpacing: '0.05em',
                        color: event.event_type === 'click' ? '#c53030' : '#2b6cb0'
                    }}>
                        {event.event_type}
                    </span>
                    <span style={{color: '#a0aec0', fontSize: '0.85rem'}}>{new Date(event.timestamp).toLocaleTimeString()}</span>
                </div>
                
                <div style={{color: '#4a5568', marginBottom: '0.5rem'}}>
                    {event.page_url}
                </div>

                {event.event_type === 'click' && (
                    <div style={{
                        fontSize: '0.85rem', 
                        color: '#718096', 
                        background: '#edf2f7', 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '4px', 
                        display: 'inline-block'
                    }}>
                        Coordinates: X:{event.x}, Y:{event.y}
                    </div>
                )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
