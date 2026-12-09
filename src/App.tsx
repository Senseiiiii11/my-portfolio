import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Guestbook from './pages/Guestbook';

function NotFound() {
  return (
    <section className="not-found section-card">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>This page is off the map.</h1>
      <p>The page you are looking for does not exist. Use the navigation to return to the portfolio.</p>
    </section>
  );
}

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/guestbook" element={<Guestbook />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;