import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Check } from 'lucide-react';
import { CONTENT, type Lang } from './data/content';
import { LINKEDIN_URL } from './config';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Mentorship } from './components/Mentorship';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { ContactCTA } from './components/ContactCTA';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'veniamin-landing-lang';

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ru' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'ru';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t.meta.title]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(LINKEDIN_URL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = LINKEDIN_URL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <div className="bg-canvas" aria-hidden="true" />
        <div className="bg-grid" aria-hidden="true" />
        <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

        <Navbar lang={lang} onChangeLang={setLang} content={t.nav} />

        <main>
          <Hero lang={lang} content={t.hero} />
          <Marquee items={t.marquee} />
          <About content={t.about} />
          <Experience content={t.experience} />
          <Mentorship lang={lang} content={t.mentorship} />
          <Skills content={t.skills} />
          <Education content={t.education} />
          <ContactCTA content={t.contact} onCopy={handleCopy} copied={copied} />
        </main>

        <Footer content={t.footer} />

        <AnimatePresence>
          {copied && (
            <motion.div
              className="toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.94 }}
              transition={{ duration: 0.2 }}
            >
              <Check size={16} color="#34d399" />
              <span>{t.contact.copied}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
