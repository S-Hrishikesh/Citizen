import React, { useState, useEffect } from 'react'
import api from '../services/api'

export default function IssueForm({ onDone }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [location, setLocation] = useState('')
  const [categories, setCategories] = useState([])
  const [users, setUsers] = useState([])
  const [reportedBy, setReportedBy] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([
      api.get('/categories'),
      api.get('/users')
    ]).then(([cRes, uRes]) => {
      setCategories(cRes.data.data || [])
      const userList = uRes.data.data || []
      setUsers(userList)
      // Auto-select first available user
      if (userList.length > 0) {
        setReportedBy(userList[0]._id)
      }
    }).catch(err => console.error('Failed to load data', err))
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!reportedBy) {
      setError('Please select a reporter')
      setLoading(false)
      return
    }

    try {
      await api.post('/issues', {
        title,
        description,
        category,
        location,
        reportedBy
      })
      alert('✅ Issue created successfully!')
      onDone()
    } catch (err) {
      console.error('Full error:', err);
      const errorMsg = err?.response?.data?.error || 
                       err?.response?.data?.errors?.[0]?.msg ||
                       'Failed to create issue';
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page">
      <h2>Create New Issue</h2>
      <form onSubmit={handleSubmit} className="form">
        {error && <div style={{
          padding: '12px',
          background: '#fee2e2',
          color: '#991b1b',
          borderRadius: '8px',
          fontSize: '14px'
        }}>❌ {error}</div>}

        <label>
          <strong>Title</strong>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Pothole on Main Street" required />
        </label>

        <label>
          <strong>Description</strong>
          <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the issue in detail..." required />
        </label>

        <label>
          <strong>Location/Address</strong>
          <input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g., Vijayanagar, Bangalore" required />
        </label>

        <label>
          <strong>Category</strong>
          <select value={category} onChange={e => setCategory(e.target.value)} required>
            <option value="">-- Select a category --</option>
            {categories.map(c => (
              <option key={c._id} value={c._id}>{c.icon} {c.name}</option>
            ))}
          </select>
        </label>

        <label>
          <strong>Reported By</strong>
          <select value={reportedBy} onChange={e => setReportedBy(e.target.value)} required>
            <option value="">-- Select a user --</option>
            {users.map(u => (
              <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
            ))}
          </select>
        </label>

        <div className="form-actions">
          <button type="submit" disabled={loading}>{loading ? '⏳ Saving...' : '✅ Create Issue'}</button>
          <button type="button" onClick={onDone}>❌ Cancel</button>
        </div>
      </form>
    </section>
  )
}
