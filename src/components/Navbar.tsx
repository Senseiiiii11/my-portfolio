import { NavLink } from 'react-router-dom';

const navigationItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
  { label: 'Guestbook', to: '/guestbook' },
];

function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <NavLink to="/" className="brand" aria-label="Stephen Kyle home">
          <span className="brand-mark">SK</span>
          <span className="brand-name">Stephen Kyle<span className="brand-dot">.</span></span>
        </NavLink>

        <nav className="main-nav" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <span className="availability"><span className="availability-dot" /> BSIT Student</span>
      </div>
    </header>
  );
}

export default Navbar;