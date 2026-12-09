import { Link } from 'react-router-dom';

function Contact() {
  return (
    <div className="page-width inner-page contact-page">
      <section className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> GET IN TOUCH</p>
        <h1>Let's start a <span className="gradient-text">conversation.</span></h1>
        <p>Have a question, an idea, or an opportunity to learn together? I'd be glad to connect.</p>
      </section>

      <section className="contact-layout">
        <article className="contact-main section-card">
          <div className="contact-orbit"><span>✳</span></div>
          <p className="eyebrow">SAY HELLO</p>
          <h2>Good things begin with a simple hello.</h2>
          <p className="contact-copy">
            I'm interested in learning from others, collaborating on student projects, and
            discussing ideas related to web development and technology.
          </p>
          <div className="contact-details">
            <div className="contact-detail-row">
              <span className="contact-detail-icon">@</span>
              <div><span className="detail-label">Email</span><strong>Add your email address here</strong></div>
            </div>
            <div className="contact-detail-row">
              <span className="contact-detail-icon">⌖</span>
              <div><span className="detail-label">School</span><strong>CTU – Danao Campus</strong></div>
            </div>
            <div className="contact-detail-row">
              <span className="contact-detail-icon">&lt;/&gt;</span>
              <div><span className="detail-label">Interests</span><strong>Frontend development · UI building</strong></div>
            </div>
          </div>
          <p className="contact-edit-note">Before submitting, replace the email line with an address you are comfortable sharing.</p>
        </article>

        <aside className="contact-side-card">
          <p className="eyebrow">CURRENTLY</p>
          <span className="contact-status"><span className="availability-dot" /> Learning and building</span>
          <h3>Open to new ideas and opportunities to grow.</h3>
          <p>Thanks for taking the time to explore my portfolio.</p>
          <Link to="/projects" className="text-link">See my projects <span aria-hidden="true">↗</span></Link>
        </aside>
      </section>
    </div>
  );
}

export default Contact;
