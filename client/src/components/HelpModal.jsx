import React from 'react'

export default function HelpModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>📚 How to Use CitiZen</h2>
        
        <div className="help-steps">
          <div className="help-step">
            <div className="help-step-number">1</div>
            <div className="help-step-content">
              <h3>View Issues</h3>
              <p>Click on the "Issues" tab to see all reported issues. Filter by status, category, or priority to find what you're looking for.</p>
            </div>
          </div>

          <div className="help-step">
            <div className="help-step-number">2</div>
            <div className="help-step-content">
              <h3>Create a New Issue</h3>
              <p>Click "Create" to report a new issue. Fill in the title, description, and select a category. Your issue will be submitted for review.</p>
            </div>
          </div>

          <div className="help-step">
            <div className="help-step-number">3</div>
            <div className="help-step-content">
              <h3>Browse Categories</h3>
              <p>Visit the "Categories" tab to explore all available issue types such as Infrastructure, Street Cleaning, Water Supply, Street Lighting, Public Spaces, and Traffic & Safety.</p>
            </div>
          </div>

          <div className="help-step">
            <div className="help-step-number">4</div>
            <div className="help-step-content">
              <h3>User Authentication</h3>
              <p>Go to "Users" to login with your credentials. Demo users are available: john@example.com or jane@example.com (password: password123).</p>
            </div>
          </div>

          <div className="help-step">
            <div className="help-step-number">5</div>
            <div className="help-step-content">
              <h3>View Statistics</h3>
              <p>Click "Statistics" to see dashboard metrics including total issues, issue status breakdown, resolution rates, and top contributors.</p>
            </div>
          </div>

          <div className="help-step">
            <div className="help-step-number">6</div>
            <div className="help-step-content">
              <h3>Track Progress</h3>
              <p>Each issue has a status (Open, In Progress, Resolved). You can track how your reported issues are being handled by officials.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <button onClick={onClose} style={{
            padding: '12px 32px',
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)'
          }}>
            Got it! 👍
          </button>
        </div>
      </div>
    </div>
  )
}
