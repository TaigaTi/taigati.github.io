import { useEffect } from 'react';
import { Routes, Route, HashRouter, Navigate, useLocation } from 'react-router-dom';
import './App.css';
import NavBar from './components/NavBar';
import Home from './components/Home';
import Work from './components/Work';
import Contact from './components/Contact';
import Awards from './components/Awards';
import Error from './components/Error';
import AOS from 'aos';
import 'aos/dist/aos.css';
import DesignDetails from './components/DesignDetails';

AOS.init();

function App() {
  return (
    <HashRouter>
      <div className='App font-montserrat'>
        <ScrollToTop />
        <NavBarWrapper />
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<Navigate to="/" replace />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:id" element={<DesignDetails />} />
            {/* Old links from before Projects and Designs were combined. */}
            <Route path="/projects" element={<Navigate to="/work?filter=engineering" replace />} />
            <Route path="/designs" element={<Navigate to="/work?filter=design" replace />} />
            <Route path="/designs/:id" element={<DesignDetails />} />
            <Route path="/awards" element={<Awards />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Error />} />
          </Routes>
        </main>
        <footer className="p-10">
          <p>Made with <i className="fa-regular fa-heart" aria-hidden="true"></i><span className="sr-only">love</span> by Tarika Birch</p>
        </footer>
      </div>
    </HashRouter>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function NavBarWrapper() {
  const location = useLocation();

  return <NavBar path={location.pathname} />;
}

export default App;
