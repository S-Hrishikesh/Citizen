import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Statistics() {
  const [overview, setOverview] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/statistics/overview')
      .then(r => setOverview(r.data.data))
      .catch(() => console.error('Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <section className="page"><p style={{ color: 'white' }}>⏳ Loading statistics...</p></section>
  if (!overview) return <section className="page"><p style={{ color: 'white' }}>Failed to load statistics</p></section>

  const StatCard = ({ title, value, icon, color }) => (
    <div className="card" style={{ textAlign: 'center', borderTop: `4px solid ${color}` }}>
      <div style={{ fontSize: '32px', marginBottom: '12px' }}>{icon}</div>
      <p style={{ color: '#6b7280', margin: '0 0 12px 0', fontSize: '14px' }}>{title}</p>
      <h3 style={{ margin: 0, fontSize: '32px', color }}>{value}</h3>
    </div>
  )

  return (
    <section className="page">
      <h2 style={{ color: 'white', marginBottom: '32px' }}>📊 Dashboard Statistics</h2>

      <div className="grid">
        <StatCard title="Total Issues" value={overview.issues.total} icon="📋" color="#6366f1" />
        <StatCard title="Open Issues" value={overview.issues.open} icon="🔴" color="#ef4444" />
        <StatCard title="In Progress" value={overview.issues.inProgress} icon="🟡" color="#f59e0b" />
        <StatCard title="Resolved" value={overview.issues.resolved} icon="✅" color="#10b981" />
        <StatCard title="Citizens" value={overview.users.totalCitizens} icon="👥" color="#3b82f6" />
        <StatCard title="Officials" value={overview.users.totalOfficials} icon="👮" color="#8b5cf6" />
      </div>

      <div style={{ marginTop: '32px', background: 'white', padding: '24px', borderRadius: '12px', maxWidth: '400px' }}>
        <h3 style={{ margin: '0 0 12px 0', color: '#1f2937' }}>Key Metric</h3>
        <div style={{
          fontSize: '48px',
          fontWeight: '700',
          color: '#6366f1',
          marginBottom: '8px'
        }}>
          {overview.metrics.resolutionRate}
        </div>
        <p style={{ margin: 0, color: '#6b7280' }}>Overall Resolution Rate</p>
      </div>
    </section>
  )
}
