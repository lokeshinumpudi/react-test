import { useState } from 'react'
import './App.css'
import Modal from './components/Modal'

interface HealthMetric {
  id: string
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: string
}

function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'members' | 'claims'>('overview')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const metrics: HealthMetric[] = [
    {
      id: '1',
      title: 'Active Members',
      value: '2,847',
      change: '+12.5%',
      trend: 'up',
      icon: '👥'
    },
    {
      id: '2',
      title: 'Claims Processed',
      value: '1,234',
      change: '+8.2%',
      trend: 'up',
      icon: '📋'
    },
    {
      id: '3',
      title: 'Avg. Processing Time',
      value: '24 hrs',
      change: '-15.3%',
      trend: 'down',
      icon: '⚡'
    },
    {
      id: '4',
      title: 'Satisfaction Score',
      value: '4.8/5',
      change: '+0.3',
      trend: 'up',
      icon: '⭐'
    }
  ]

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo" aria-label="Loop Health">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="3"/>
                <path d="M10 16C10 12.6863 12.6863 10 16 10C19.3137 10 22 12.6863 22 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </div>
            <h1 className="logo-text">Loop Health</h1>
          </div>
          <nav className="nav" data-active={activeTab} role="navigation" aria-label="Main navigation">
            <button
              className={`nav-button ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
              aria-current={activeTab === 'overview' ? 'page' : undefined}
            >
              Overview
            </button>
            <button
              className={`nav-button ${activeTab === 'members' ? 'active' : ''}`}
              onClick={() => setActiveTab('members')}
              aria-current={activeTab === 'members' ? 'page' : undefined}
            >
              Members
            </button>
            <button
              className={`nav-button ${activeTab === 'claims' ? 'active' : ''}`}
              onClick={() => setActiveTab('claims')}
              aria-current={activeTab === 'claims' ? 'page' : undefined}
            >
              Claims
            </button>
          </nav>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <section className="welcome-section">
            <h2 className="welcome-title">Welcome back</h2>
            <p className="welcome-subtitle">
              Here's what's happening with your healthcare management today
            </p>
            <button 
              className="welcome-button" 
              onClick={() => setIsModalOpen(true)}
              aria-label="Get started with dashboard"
            >
              Get Started
            </button>
          </section>

          <section className="metrics-grid" aria-label="Health metrics overview">
            {metrics.map((metric) => (
              <article key={metric.id} className="metric-card">
                <div className="metric-header">
                  <span className="metric-icon" role="img" aria-label={metric.title}>
                    {metric.icon}
                  </span>
                  <h3 className="metric-title">{metric.title}</h3>
                </div>
                <div className="metric-content">
                  <p className="metric-value">{metric.value}</p>
                  <span className={`metric-change ${metric.trend}`}>
                    {metric.trend === 'up' ? '↑' : '↓'} {metric.change}
                  </span>
                </div>
              </article>
            ))}
          </section>

          <section className="action-section">
            <div className="action-card">
              <div className="action-content">
                <h3 className="action-title">Process New Claims</h3>
                <p className="action-description">
                  Review and approve pending healthcare claims efficiently
                </p>
              </div>
              <button className="action-button primary" aria-label="View pending claims">
                View Claims
              </button>
            </div>

            <div className="action-card">
              <div className="action-content">
                <h3 className="action-title">Member Support</h3>
                <p className="action-description">
                  Connect with members and address their healthcare needs
                </p>
              </div>
              <button className="action-button secondary" aria-label="Open support dashboard">
                Open Support
              </button>
            </div>
          </section>

          <section className="status-section">
            <div className="status-card">
              <div className="status-indicator success" aria-label="All systems operational"></div>
              <div className="status-content">
                <h4 className="status-title">All Systems Operational</h4>
                <p className="status-description">Last checked: Just now</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <p className="footer-text">
          Loop Health &copy; 2026. Compliant with HIPAA and healthcare data protection standards.
        </p>
      </footer>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Get Started">
        <p>Welcome to Loop Health Dashboard!</p>
        <p style={{ marginTop: '1rem' }}>
          This healthcare management platform helps you efficiently manage member information, 
          process claims, and monitor key health metrics.
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button 
            onClick={() => setIsModalOpen(false)}
            style={{ 
              background: 'var(--white)', 
              color: 'var(--primary-600)', 
              border: '2px solid var(--primary-600)' 
            }}
          >
            Close
          </button>
          <button onClick={() => {
            setIsModalOpen(false)
            setActiveTab('members')
          }}>
            View Members
          </button>
        </div>
      </Modal>
    </div>
  )
}

export default App
