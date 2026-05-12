import './About.css'

function About() {
  return (
    <section className="about-page">
      <div className="about-hero">
        <h1 className="about-logo">₿ Cryptonite</h1>
        <p className="about-tagline">Cryptocurrency dashboard — student project</p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3>Project</h3>
          <p>
            Cryptonite tracks the top 100 cryptocurrencies by market cap using the CoinGecko public
            API. It features real-time price charts (coming soon), a coin selector for personalised
            dashboards, and AI-powered market recommendations.
          </p>
        </div>

        <div className="about-card">
          <h3>Tech Stack</h3>
          <ul>
            <li>React 19 + TypeScript</li>
            <li>Vite 8 (build tooling)</li>
            <li>Redux Toolkit + React-Redux</li>
            <li>React Router v7</li>
            <li>Recharts (live charts)</li>
            <li>Axios (HTTP)</li>
          </ul>
        </div>

        <div className="about-card about-card--accent">
          <h3>Developer</h3>
          <img
            src="/developer.jpg"
            alt="Omri Abu Daula"
            className="dev-photo"
          />
          <dl>
            <dt>Name</dt>
            <dd>Omri Abu Daula</dd>
            <dt>Institution</dt>
            <dd>John Bryce Training</dd>
            <dt>Programme</dt>
            <dd>Full-Stack Development</dd>
          </dl>
        </div>

        <div className="about-card">
          <h3>APIs</h3>
          <ul>
            <li>
              <strong>CoinGecko</strong> — market data (free tier)
            </li>
            <li>
              <strong>CryptoCompare</strong> — live prices (placeholder)
            </li>
            <li>
              <strong>NVIDIA / OpenAI</strong> — AI recommendations (placeholder)
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
