import { ArrowUp } from 'lucide-react';
import type { ContentSchema } from '../data/content';
import { LINKEDIN_URL } from '../config';

interface FooterProps {
  content: ContentSchema['footer'];
}

export function Footer({ content }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <strong>{content.rights}</strong> · {content.madeWith}
          </div>

          <div className="footer__links">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <button type="button" className="footer__top" onClick={scrollToTop}>
              <ArrowUp size={15} />
              <span>{content.backToTop}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
