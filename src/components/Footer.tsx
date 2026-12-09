import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link to="/" className="footer-brand">SK<span>.</span></Link>
        <p>Designed and built by Stephen Kyle E. Patalinghug.</p>
        <span className="footer-year">React · TypeScript · CSS</span>
      </div>
    </footer>
  );
}

export default Footer;
