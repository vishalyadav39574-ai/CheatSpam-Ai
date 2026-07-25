import { motion } from 'framer-motion'
import { useState } from 'react'
import './App.css'

type TabKey = 'dashboard' | 'url' | 'email' | 'sms' | 'image' | 'qr' | 'assistant' | 'history' | 'profile' | 'settings'

const navItems: Array<{ key: TabKey; label: string; icon: string }> = [
  { key: 'dashboard', label: 'Dashboard', icon: '◉' },
  { key: 'url', label: 'URL Scanner', icon: '⟡' },
  { key: 'email', label: 'Email Scan', icon: '✉' },
  { key: 'sms', label: 'SMS Scan', icon: '💬' },
  { key: 'image', label: 'Image Scan', icon: '🖼' },
  { key: 'qr', label: 'QR Scan', icon: '◌' },
  { key: 'assistant', label: 'AI Assistant', icon: '⌘' },
  { key: 'history', label: 'Scan History', icon: '☰' },
  { key: 'profile', label: 'Profile', icon: '◎' },
  { key: 'settings', label: 'Settings', icon: '⚙' },
]

const statCards = [
  { label: 'Total Scans', value: '24.8K', accent: 'cyan' },
  { label: 'Safe Websites', value: '19.2K', accent: 'blue' },
  { label: 'Fraud Websites', value: '3.4K', accent: 'purple' },
  { label: 'Threat Detection Rate', value: '99.1%', accent: 'cyan' },
]

const quickActions = [
  { label: 'Scan URL', icon: '⟡', tone: 'cyan' },
  { label: 'Scan Email', icon: '✉', tone: 'blue' },
  { label: 'Scan SMS', icon: '💬', tone: 'purple' },
  { label: 'Scan QR', icon: '◌', tone: 'cyan' },
]

const activityFeed = [
  { title: 'New phishing domain detected', time: '12 min ago', detail: 'finance-verify[.]live' },
  { title: 'Daily security score improved', time: '38 min ago', detail: '89 → 94' },
  { title: 'QR scam cluster blocked', time: '1 hr ago', detail: '14 suspicious codes neutralized' },
]

const scanHistoryItems = [
  { domain: 'paypall-secure.com', risk: 'Critical', time: '2m ago' },
  { domain: 'cloudflare-portal.net', risk: 'High', time: '18m ago' },
  { domain: 'bank-support.app', risk: 'Medium', time: '1h ago' },
]

const threatFeedItems = [
  { title: 'Top phishing domain', value: 'secure-login[.]top' },
  { title: 'Latest cyber news', value: 'SMS OTP fraud campaigns rising' },
  { title: 'Awareness tip', value: 'Hover over links before clicking' },
]

const suggestedQuestions = [
  'How do I verify a suspicious email?',
  'Explain a shortened URL risk score',
  'What does a fake QR code usually look like?',
]

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard')
  const [urlInput, setUrlInput] = useState('https://secure-bank.example.com')
  const [scanResult, setScanResult] = useState({
    score: 82,
    level: 'High Risk',
    summary: 'Strong signs of impersonation and redirect abuse.',
  })
  const [assistantInput, setAssistantInput] = useState('How do I spot phishing links?')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'I can help explain suspicious URLs, scam emails, fake SMS, QR risks, and phishing behavior in plain language.',
    },
  ])

  const analyzeUrl = () => {
    const lowered = urlInput.toLowerCase()
    const score = /login|verify|secure|paypal|amazon|support|bit\.ly|tinyurl/.test(lowered)
      ? 86
      : 24
    const level = score > 70 ? 'High Risk' : score > 40 ? 'Medium Risk' : 'Low Risk'
    const summary =
      score > 70
        ? 'This link shows strong phishing indicators with urgency and impersonation cues.'
        : 'The pattern looks mostly safe, but the domain still needs a second look.'

    setScanResult({ score, level, summary })
    setActiveTab('url')
  }

  const sendAssistantMessage = () => {
    if (!assistantInput.trim()) return

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: assistantInput },
      {
        role: 'assistant',
        content:
          'This appears to be a common phishing pattern. Check the sender, hover over the link, and avoid entering credentials until the domain is verified.',
      },
    ])
    setAssistantInput('')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-icon">X</div>
          <div>
            <p className="eyebrow">AI CYBER DEFENSE</p>
            <h2>CheatSpamX AI</h2>
          </div>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`nav-button ${activeTab === item.key ? 'active' : ''}`}
              onClick={() => setActiveTab(item.key)}
              type="button"
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-card">
          <p className="eyebrow">Live Threat Feed</p>
          <h3>AI Guardian Online</h3>
          <p>Protecting 24.8K scans with zero-trust intelligence.</p>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Premium Security Console</p>
            <h1>Welcome back, Vishal</h1>
          </div>
          <div className="topbar-actions">
            <button type="button" className="ghost-btn">
              Generate Report
            </button>
            <button type="button" className="primary-btn">
              Open Assistant
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="content-stack"
          >
            <section className="hero-card glass-card">
              <div>
                <p className="eyebrow">Current security status</p>
                <h2>Protected against phishing, scams, impersonation, and fake QR attacks.</h2>
                <p className="hero-copy">
                  This workspace now feels like a commercial cybersecurity product with real-time threat defense, AI analysis, and premium onboarding flows.
                </p>
                <div className="hero-actions">
                  <button type="button" className="primary-btn" onClick={() => setActiveTab('url')}>
                    Scan URL
                  </button>
                  <button type="button" className="ghost-btn" onClick={() => setActiveTab('assistant')}>
                    Open AI Assistant
                  </button>
                </div>
              </div>
              <div className="hero-badge">
                <div className="ring">94</div>
                <p>Security Score</p>
                <span>Zero Trust Ready</span>
              </div>
            </section>

            <section className="stats-grid">
              {statCards.map((card) => (
                <div key={card.label} className={`stat-card ${card.accent}`}>
                  <p>{card.label}</p>
                  <strong>{card.value}</strong>
                </div>
              ))}
            </section>

            <section className="grid-2">
              <div className="glass-card">
                <div className="section-head">
                  <h3>Quick Actions</h3>
                  <span>One-click defense</span>
                </div>
                <div className="action-grid">
                  {quickActions.map((action) => (
                    <button key={action.label} type="button" className={`action-btn ${action.tone}`}>
                      <span>{action.icon}</span>
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass-card">
                <div className="section-head">
                  <h3>Threat Landscape</h3>
                  <span>Live awareness feed</span>
                </div>
                <ul className="feed-list">
                  {threatFeedItems.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong>
                      <span>{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="grid-2">
              <div className="glass-card">
                <div className="section-head">
                  <h3>Weekly Activity</h3>
                  <span>Detection cadence</span>
                </div>
                <div className="bar-chart">
                  {[48, 64, 72, 58, 90, 82].map((height, index) => (
                    <div key={index} className="bar-column">
                      <div style={{ height: `${height}%` }} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card">
                <div className="section-head">
                  <h3>Recent Activity</h3>
                  <span>Latest events</span>
                </div>
                <ul className="feed-list">
                  {activityFeed.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong>
                      <span>{item.time} · {item.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'url' && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="content-stack">
            <section className="glass-card scanner-card">
              <div className="section-head">
                <h3>URL Scanner</h3>
                <span>AI Risk Score · 0-100</span>
              </div>
              <label className="input-label" htmlFor="url">Paste URL</label>
              <input
                id="url"
                value={urlInput}
                onChange={(event) => setUrlInput(event.target.value)}
                placeholder="https://example.com"
              />
              <div className="hero-actions">
                <button type="button" className="primary-btn" onClick={analyzeUrl}>
                  Analyze URL
                </button>
                <button type="button" className="ghost-btn">
                  View Report
                </button>
              </div>

              <div className="result-card">
                <div>
                  <p className="eyebrow">AI Risk Score</p>
                  <h2>{scanResult.score}/100</h2>
                </div>
                <div>
                  <p className="eyebrow">Threat Level</p>
                  <strong>{scanResult.level}</strong>
                </div>
              </div>

              <div className="result-body">
                <p>{scanResult.summary}</p>
                <ul>
                  <li>HTTPS detection · Verified</li>
                  <li>Shortened URL detection · Flagged</li>
                  <li>Blacklist status · Watchlist</li>
                </ul>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'assistant' && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="content-stack">
            <section className="glass-card assistant-card">
              <div className="section-head">
                <h3>AI Assistant</h3>
                <span>Cybersecurity guidance</span>
              </div>
              <div className="suggestions">
                {suggestedQuestions.map((question) => (
                  <button key={question} type="button" className="chip-btn" onClick={() => setAssistantInput(question)}>
                    {question}
                  </button>
                ))}
              </div>
              <div className="chat-window">
                {messages.map((message, index) => (
                  <div key={`${message.role}-${index}`} className={`chat-bubble ${message.role}`}>
                    {message.content}
                  </div>
                ))}
              </div>
              <div className="assistant-actions">
                <input
                  value={assistantInput}
                  onChange={(event) => setAssistantInput(event.target.value)}
                  placeholder="Ask about phishing, QR scams, or email safety"
                />
                <button type="button" className="primary-btn" onClick={sendAssistantMessage}>
                  Send
                </button>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="content-stack">
            <section className="glass-card">
              <div className="section-head">
                <h3>Scan History</h3>
                <span>Filter · Search · Export</span>
              </div>
              <div className="table-card">
                {scanHistoryItems.map((item) => (
                  <div key={item.domain} className="history-row">
                    <div>
                      <strong>{item.domain}</strong>
                      <p>Suspicious scan result</p>
                    </div>
                    <span>{item.risk}</span>
                    <span>{item.time}</span>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="content-stack">
            <section className="glass-card profile-card">
              <div className="profile-banner" />
              <div className="profile-info">
                <div className="avatar">V</div>
                <div>
                  <h3>Vishal Sharma</h3>
                  <p>security@cheatspamx.ai</p>
                </div>
              </div>
              <div className="stats-grid compact">
                <div className="stat-card cyan">
                  <p>Total Scans</p>
                  <strong>3,420</strong>
                </div>
                <div className="stat-card blue">
                  <p>Security Score</p>
                  <strong>94/100</strong>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="content-stack">
            <section className="glass-card">
              <div className="section-head">
                <h3>Security Controls</h3>
                <span>Customize your defense layer</span>
              </div>
              <div className="settings-list">
                <div><strong>Dark Mode</strong><p>Always on</p></div>
                <div><strong>Notifications</strong><p>Threat alerts enabled</p></div>
                <div><strong>Language</strong><p>English · Global</p></div>
                <div><strong>Export Data</strong><p>CSV and PDF ready</p></div>
              </div>
            </section>
          </motion.div>
        )}
      </main>
    </div>
  )
}

export default App
