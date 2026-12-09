import { Link } from 'react-router-dom';

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'];

function Home() {
  return (
    <div className="page-width home-page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> HELLO, I'M STEPHEN KYLE</p>
          <h1>Building thoughtful<br /><span className="gradient-text">digital experiences.</span></h1>
          <p className="hero-description">
            I'm <strong>Stephen Kyle E. Patalinghug</strong>, a BSIT student at Cebu Technological
            University – Danao Campus, learning to turn ideas into useful and engaging web experiences.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">Explore my projects <span aria-hidden="true">↗</span></Link>
            <Link className="button button-secondary" to="/about">More about me</Link>
          </div>
          <div className="hero-meta">
            <span><span className="meta-check">✓</span> Curious by nature</span>
            <span><span className="meta-check">✓</span> Always learning</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Decorative developer code card">
          <div className="visual-glow" />
          <div className="code-window">
            <div className="window-topbar">
              <div className="window-dots"><i /><i /><i /></div>
              <span>stephen.tsx</span>
              <span className="window-menu">···</span>
            </div>
            <div className="code-content">
              <p><span className="code-muted">01</span> <span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</p>
              <p><span className="code-muted">02</span> &nbsp; name: <span className="code-green">'Stephen Kyle'</span>,</p>
              <p><span className="code-muted">03</span> &nbsp; course: <span className="code-green">'BSIT'</span>,</p>
              <p><span className="code-muted">04</span> &nbsp; focus: <span className="code-green">'Web Development'</span>,</p>
              <p><span className="code-muted">05</span> &nbsp; learning: [</p>
              <p><span className="code-muted">06</span> &nbsp; &nbsp; <span className="code-orange">'React'</span>, <span className="code-orange">'TypeScript'</span></p>
              <p><span className="code-muted">07</span> &nbsp; ]</p>
              <p><span className="code-muted">08</span> {'}'};</p>
              <p className="code-spacer"><span className="code-muted">09</span></p>
              <p><span className="code-muted">10</span> <span className="code-purple">export default</span> developer;</p>
            </div>
            <div className="code-window-footer"><span className="terminal-dot" /> Ready to build something meaningful</div>
          </div>
          <div className="floating-chip chip-top"><span>✦</span> Creative mindset</div>
          <div className="floating-chip chip-bottom"><span className="chip-brackets">{'</>'}</span> Front-end learner</div>
        </div>
      </section>

      <section className="quick-info-grid" aria-label="Portfolio highlights">
        <div className="quick-info-card"><span className="quick-info-number">05</span><span className="quick-info-label">Core technologies</span></div>
        <div className="quick-info-card"><span className="quick-info-number">03</span><span className="quick-info-label">Featured projects</span></div>
        <div className="quick-info-card"><span className="quick-info-number">04</span><span className="quick-info-label">Portfolio pages</span></div>
      </section>

      <section className="skills-strip">
        <div>
          <p className="eyebrow">MY TOOLKIT</p>
          <h2>Technologies I'm learning</h2>
        </div>
        <div className="skills-list">
          {skills.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}
        </div>
      </section>
    </div>
  );
}

export default Home;
