import React from 'react'

export default function Header({ onNavigate, onHelpClick }) {
  return (
    <header className="header">
      <h1>CitiZen</h1>
      <nav>
        <button onClick={() => onNavigate('issues')}>Issues</button>
        <button onClick={() => onNavigate('create')}>Create</button>
        <button onClick={() => onNavigate('categories')}>Categories</button>
        <button onClick={() => onNavigate('users')}>Users</button>
        <button onClick={() => onNavigate('statistics')}>Statistics</button>
        <button onClick={onHelpClick} className="help-btn" title="Help">?</button>
      </nav>
    </header>
  )
}
