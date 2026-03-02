import React, { useState } from 'react'
import api from '../services/api'

export default function Users() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const res = await api.post('/users/login', { email, password })
      setSuccess(`✅ Welcome, ${res.data.data?.name}!`)
      // localStorage.setItem('token', res.data.token)
      setEmail('')
      setPassword('')
    } catch (err) {
      console.error(err)
      setError(err?.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page">
      <h2 style={{ color: 'white', marginBottom: '32px' }}>👤 User Login</h2>
      
      <div style={{ maxWidth: '500px', margin: '0 auto' }}>
        <div style={{
          background: 'white',
          padding: '32px',
          borderRadius: '12px',
          marginBottom: '24px'
        }}>
          {success && <div style={{
            padding: '12px 16px',
            background: '#d1fae5',
            color: '#065f46',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '14px'
          }}>{success}</div>}

          {error && <div style={{
            padding: '12px 16px',
            background: '#fee2e2',
            color: '#991b1b',
            borderRadius: '8px',
            marginBottom: '16px',
            fontSize: '14px'
          }}>❌ {error}</div>}

          <form onSubmit={handleLogin} className="form">
            <label>
              <strong>Email</strong>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            </label>
            <label>
              <strong>Password</strong>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </label>
            <div className="form-actions">
              <button type="submit" disabled={loading}>
                {loading ? '⏳ Logging in...' : '🔓 Login'}
              </button>
            </div>
          </form>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '24px', borderRadius: '12px', color: 'white' }}>
          <h3 style={{ marginTop: 0 }}>📝 Demo Credentials</h3>
          <p style={{ margin: '8px 0', fontSize: '14px' }}>
            <strong>Citizens:</strong><br/>
            • john@example.com | password123<br/>
            • jane@example.com | password123
          </p>
          <p style={{ margin: '8px 0', fontSize: '14px' }}>
            <strong>Officials:</strong><br/>
            • mike@city.gov | password123<br/>
            • sarah@city.gov | password123
          </p>
        </div>
      </div>
    </section>
  )
}
