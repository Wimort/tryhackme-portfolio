import './App.css'

function App() {
  const stats = [
    { value: '2', label: 'Rooms completed', detail: 'Documented here' },
    { value: '—', label: 'Rooms in progress', detail: 'Not provided' },
    { value: '—', label: 'Badges earned', detail: 'Not provided' },
  ]

  const rooms = [
    {
      title: 'Offensive Security Intro',
      category: 'Offensive security',
      status: 'Completed',
      accent: 'green',
      url: 'https://tryhackme.com/room/offensivesecurityintrokKx12',
    },
    {
      title: 'Defensive Security Intro',
      category: 'Defensive security',
      status: 'Completed',
      accent: 'cyan',
      url: 'https://tryhackme.com/room/defensivesecurityintroexp',
    },
  ]

  return (
    <main>
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Portfolio home">
          <span className="brand-mark">TH</span>
          <span>THM // Portfolio</span>
        </a>
        <div className="nav-links">
          <a href="#progress">Progress</a>
          <a href="#learning">Learning</a>
          <a className="nav-cta" href="#connect">Connect</a>
        </div>
      </nav>

      <section className="hero-section" id="top">
        <div className="grid-overlay" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> Cybersecurity learning log</p>
          <h1>Documenting my path<br />through <span>cybersecurity.</span></h1>
          <p className="hero-lede">
            Hands-on labs, practical write-ups, and a clear record of
            skills developed through TryHackMe.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#progress">View progress <span>↓</span></a>
            <a className="button button-secondary" href="#learning">Explore learning</a>
          </div>
        </div>
        <div className="terminal-card" aria-label="Learning status">
          <div className="terminal-header">
            <div className="terminal-dots"><i /><i /><i /></div>
            <span>thm-status.sh</span>
          </div>
          <div className="terminal-body">
            <p><span>$</span> whoami</p>
            <strong>mortonwill49</strong>
            <p><span>$</span> status --learning</p>
            <div className="status-line"><i /> ready_to_learn</div>
          </div>
        </div>
      </section>

      <section className="progress-section" id="progress">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Live progress</p>
            <h2>Learning overview</h2>
          </div>
          <p>Updated manually as learning milestones are reached.</p>
        </div>
        <div className="stats-grid">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <div className="stat-value">{stat.value}</div>
              <h3>{stat.label}</h3>
              <p>{stat.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="learning-section" id="learning">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Learning paths</p>
            <h2>Completed rooms</h2>
          </div>
          <p>A record of the completed TryHackMe rooms shared so far.</p>
        </div>
        <div className="room-grid">
          {rooms.map((room) => (
            <article className="room-card" key={room.title}>
              <div className={`room-icon ${room.accent}`} aria-hidden="true">›_</div>
              <div className="room-meta">
                <span>{room.category}</span>
                <span className="status"><i /> {room.status}</span>
              </div>
              <h3>{room.title}</h3>
              <a href={room.url} target="_blank" rel="noreferrer">View on TryHackMe <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="connect-section" id="connect">
        <div>
          <p className="eyebrow"><span /> Open to connect</p>
          <h2>Let&apos;s talk cybersecurity.</h2>
        </div>
        <div className="connect-links">
          <a className="button button-secondary" href="https://tryhackme.com/p/mortonwill49" target="_blank" rel="noreferrer">
            TryHackMe profile <span>↗</span>
          </a>
          <a className="button button-primary" href="https://github.com/Wimort" target="_blank" rel="noreferrer">
            GitHub profile <span>↗</span>
          </a>
        </div>
      </section>
    </main>
  )
}

export default App
