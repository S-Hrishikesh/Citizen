import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Issues({ onCreate }) {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchIssues()
  }, [])

  async function fetchIssues() {
    setLoading(true)
    try {
      const res = await api.get('/issues')
      setIssues(res.data.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      OPEN: '#ef4444',
      IN_PROGRESS: '#f59e0b',
      RESOLVED: '#10b981',
      CLOSED: '#6b7280'
    }
    return colors[status] || '#6b7280'
  }

  const getPriorityBadge = (priority) => {
    const colors = {
      CRITICAL: '#ef4444',
      HIGH: '#f97316',
      MEDIUM: '#f59e0b',
      LOW: '#10b981'
    }
    return colors[priority] || '#6b7280'
  }

  return (
    <section className="page">
      <div className="page-header">
        <h2>📋 Issues</h2>
        <button onClick={onCreate}>➕ Create Issue</button>
      </div>

      {loading ? (
        <p style={{ color: 'white', fontSize: '18px' }}>⏳ Loading issues...</p>
      ) : (
        <>
          {issues.length === 0 ? (
            <div style={{
              background: 'white',
              padding: '32px',
              borderRadius: '12px',
              textAlign: 'center',
              color: '#6b7280'
            }}>
              <p style={{ fontSize: '18px', marginBottom: '16px' }}>No issues yet</p>
              <button onClick={onCreate} style={{
                padding: '12px 24px',
                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer'
              }}>Create the first issue</button>
            </div>
          ) : (
            <ul className="list">
              {issues.map(issue => (
                <li key={issue._id} className="card">
                  <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <h3 style={{ margin: 0, flex: 1 }}>{issue.title}</h3>
                    <span style={{
                      padding: '4px 12px',
                      background: getStatusColor(issue.status),
                      color: 'white',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600',
                      whiteSpace: 'nowrap',
                      marginLeft: '8px'
                    }}>{issue.status}</span>
                  </div>
                  <p>{issue.description}</p>
                  <div style={{ display: 'flex', gap: '12px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <small style={{ background: '#f3f4f6', padding: '4px 8px', borderRadius: '4px' }}>
                      📂 {issue.category?.name || '—'}
                    </small>
                    <small style={{
                      background: getPriorityBadge(issue.priority),
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '4px'
                    }}>
                      {issue.priority}
                    </small>
                  </div>
                  <small style={{ color: '#9ca3af' }}>
                    👤 {issue.reportedBy?.name || '—'} • 📅 {new Date(issue.createdAt).toLocaleDateString()}
                  </small>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
