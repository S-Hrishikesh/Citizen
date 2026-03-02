import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Categories() {
  const [cats, setCats] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/categories')
      .then(r => setCats(r.data.data || []))
      .catch(() => setCats([]))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="page">
      <h2 style={{ color: 'white', marginBottom: '32px' }}>📂 Issue Categories</h2>
      {loading ? (
        <p style={{ color: 'white' }}>⏳ Loading categories...</p>
      ) : (
        <ul className="list">
          {cats.map(c => (
            <li key={c._id} className="card" style={{ borderLeft: `4px solid ${c.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <span style={{ fontSize: '32px' }}>{c.icon}</span>
                <h3 style={{ margin: 0, color: c.color }}>{c.name}</h3>
              </div>
              <p>{c.description}</p>
              <div style={{ display: 'flex', gap: '12px', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e5e7eb' }}>
                <small style={{ background: '#f3f4f6', padding: '4px 8px', borderRadius: '4px' }}>
                  📊 Total: {c.totalIssues}
                </small>
                <small style={{ background: '#d1fae5', padding: '4px 8px', borderRadius: '4px', color: '#065f46' }}>
                  ✅ Resolved: {c.resolvedIssues}
                </small>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
