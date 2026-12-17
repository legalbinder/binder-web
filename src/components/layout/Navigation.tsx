import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../ui/Button.css';
import './Navigation.css';

const navLinks = [
  { label: '¿Por qué Binder?', hash: '#porquebinder' },
  { label: 'Funcionalidades', hash: '#funcionalidades' },
  { label: 'Soluciones', hash: '#soluciones' },
  { label: 'Contacto', hash: '#contacto' },
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { pathname, search } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    let frame: number | undefined;

    const updateNavigation = () => {
      frame = undefined;
      setIsScrolled(window.scrollY > 20);
      if (!isHome) return;

      // Track the section just below the fixed navigation.
      const current = navLinks.find(({ hash }) => {
        const bounds = document.getElementById(hash.slice(1))?.getBoundingClientRect();
        return bounds && bounds.top <= 150 && bounds.bottom > 150;
      });
      setActiveSection(current?.hash ?? '');
    };

    const scheduleUpdate = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(updateNavigation);
    };

    const handleScroll = () => {
      if (window.scrollY > 50) setIsMobileMenuOpen(false);
      scheduleUpdate();
    };

    updateNavigation();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleUpdate);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
    };
  }, [isHome]);

  const closeMenu = () => setIsMobileMenuOpen(false);
  const homeSection = (hash: string) => isHome ? { search, hash } : `/${hash}`;

  const sectionLinks = navLinks.map(({ label, hash }) => {
    const isActive = isHome && activeSection === hash;
    return (
      <Link
        key={hash}
        to={homeSection(hash)}
        onClick={closeMenu}
        className={isActive ? 'active' : undefined}
        aria-current={isActive ? 'location' : undefined}
      >
        {label}
      </Link>
    );
  });

  const actions = (
    <>
      <Link className="btn btn--primary" to={homeSection('#contacto')} onClick={closeMenu}>
        Agendar demo
      </Link>
      <a
        className="btn btn--secondary"
        href="https://thelegalbinder.com"
        target="_blank"
        rel="noopener noreferrer"
        onClick={closeMenu}
      >
        Iniciar sesión
      </a>
    </>
  );

  return (
    <nav
      aria-label="Principal"
      className={`navigation ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isMobileMenuOpen) {
          closeMenu();
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="container-wide">
        <div className="nav-content">
          <div className="nav-content-left">
            <button
              ref={toggleRef}
              type="button"
              className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(open => !open)}
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
              aria-controls={isMobileMenuOpen ? 'mobile-menu' : undefined}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <Link
              to={isHome ? homeSection('#home') : '/'}
              className="logo"
              aria-label="Binder, inicio"
              onClick={closeMenu}
            >
              <img src="/lightmode_default.svg" alt="Binder" className="logo-full" />
              <img src="/lightmode_default_isotipo.svg" alt="Binder" className="logo-isotipo" />
            </Link>
          </div>

          <div className="nav-links">{sectionLinks}</div>
          <div className="nav-content-right">
            <div className="nav-actions">{actions}</div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div id="mobile-menu" className="mobile-menu">
            {sectionLinks}
            <div className="mobile-menu-actions">{actions}</div>
          </div>
        )}
      </div>
    </nav>
  );
};
