import React from 'react'
import { useState } from 'react'
import Issues from './pages/Issues'
import IssueForm from './pages/IssueForm'
import Categories from './pages/Categories'
import Users from './pages/Users'
import Statistics from './pages/Statistics'
import Header from './components/Header'
import HelpModal from './components/HelpModal'

export default function App() {
  const [route, setRoute] = useState('issues')
  const [helpOpen, setHelpOpen] = useState(false)

  return (
    <div className="app">
      <Header onNavigate={setRoute} onHelpClick={() => setHelpOpen(true)} />
      <HelpModal isOpen={helpOpen} onClose={() => setHelpOpen(false)} />
      <main>
        {route === 'issues' && <Issues onCreate={() => setRoute('create')} />}
        {route === 'create' && <IssueForm onDone={() => setRoute('issues')} />}
        {route === 'categories' && <Categories />}
        {route === 'users' && <Users />}
        {route === 'statistics' && <Statistics />}
      </main>
    </div>
  )
}
