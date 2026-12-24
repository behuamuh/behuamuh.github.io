import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import type { ContentSchema, Lang } from '../data/content';
import { LINKEDIN_URL } from '../config';
import { LinkedInIcon } from './LinkedInIcon';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  content: ContentSchema['nav'];
}

export function Navbar({ lang, onChangeLang, content }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1040) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const links = [
    { href: '#about', label: content.about },
    { href: '#experience', label: content.experience },
    { href: '#mentorship', label: content.mentorship },
    { href: '#skills', label: content.skills },
    { href: '#education', label: content.education },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container">
        <div className="navbar__inner">
          <a href="#top" className="brand" aria-label="Veniamin Shitikov">
            <span className="brand__mark">VS</span>
            <span>{lang === 'ru' ? 'Вениамин Шитиков' : 'Veniamin Shitikov'}</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {links.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="lang-switch" role="group" aria-label="Language switch">
              <motion.span
                className="lang-switch__pill"
                animate={{ x: lang === 'ru' ? '0%' : '100%' }}
                transition={{ type: 'spring', stiffness: 460, damping: 34 }}
              />
              <button
                type="button"
                className={`lang-switch__btn ${lang === 'ru' ? 'lang-switch__btn--active' : ''}`}
                onClick={() => onChangeLang('ru')}
                aria-pressed={lang === 'ru'}
              >
                RU
              </button>
              <button
                type="button"
                className={`lang-switch__btn ${lang === 'en' ? 'lang-switch__btn--active' : ''}`}
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta"
            >
              <LinkedInIcon size={16} />
              <span>{content.contact}</span>
            </a>

            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#67e8f9' }}
              >
                <LinkedInIcon size={16} />
                <span>{content.contact}</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
