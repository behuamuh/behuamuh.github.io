import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type { ContentSchema } from '../data/content';
import { LINKEDIN_URL } from '../config';
import { LinkedInIcon } from './LinkedInIcon';

interface ContactCTAProps {
  content: ContentSchema['contact'];
  onCopy: () => void;
  copied: boolean;
}

export function ContactCTA({ content, onCopy, copied }: ContactCTAProps) {
  return (
    <section id="contact" className="section" style={{ paddingBottom: 88 }}>
      <div className="container">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <div className="eyebrow" style={{ justifyContent: 'center' }}>
            <span className="eyebrow-dot" />
            <span>{content.eyebrow}</span>
          </div>

          <h2 className="contact-card__title">
            {content.titleStart}{' '}
            <span className="gradient-text">{content.titleHighlight}</span>
          </h2>

          <p className="contact-card__subtitle">{content.subtitle}</p>

          <div className="contact-bullets">
            {content.bullets.map((item) => (
              <span className="contact-bullet" key={item}>
                <Check size={15} color="#34d399" />
                {item}
              </span>
            ))}
          </div>

          <div className="contact-actions">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <LinkedInIcon size={18} />
              <span>{content.primaryCta}</span>
              <ArrowUpRight size={17} />
            </a>

            <button type="button" className="btn btn-secondary" onClick={onCopy}>
              {copied ? <Check size={17} color="#34d399" /> : <Copy size={17} />}
              <span>{copied ? content.copied : content.copyCta}</span>
            </button>
          </div>

          <div className="contact-handle">{content.handleNote}</div>
        </motion.div>
      </div>
    </section>
  );
}
