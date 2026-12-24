import { motion } from 'framer-motion';
import { Globe2, Languages, MapPin, ShieldCheck, Users } from 'lucide-react';
import type { ContentSchema } from '../data/content';
import { SpotlightCard } from './SpotlightCard';

interface AboutProps {
  content: ContentSchema['about'];
}

export function About({ content }: AboutProps) {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>{content.eyebrow}</span>
          </div>
          <h2 className="section-title">
            {content.titleStart} <span className="gradient-text">{content.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{content.lead}</p>
        </motion.div>

        <div className="bento-grid">
          <motion.div
            className="bento-span-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <SpotlightCard
              className="bento-card"
              spotlightColor="rgba(34, 211, 238, 0.2)"
              style={{ height: '100%' }}
            >
              <div className="card-icon" style={{ color: '#22d3ee' }}>
                <ShieldCheck size={22} />
              </div>
              <h3>{content.cards.approachTitle}</h3>
              <div className="quote-box">{content.cards.approachQuote}</div>
              <p>{content.cards.approachBody}</p>
              <div className="tag-row">
                {content.cards.approachTags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            className="bento-span-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <SpotlightCard
              className="bento-card"
              spotlightColor="rgba(236, 72, 153, 0.2)"
              style={{ height: '100%' }}
            >
              <div className="card-icon" style={{ color: '#f472b6' }}>
                <Globe2 size={22} />
              </div>
              <h3>{content.cards.missionTitle}</h3>
              <p>{content.cards.missionBody}</p>
            </SpotlightCard>
          </motion.div>

          <motion.div
            className="bento-span-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            <SpotlightCard
              className="bento-card"
              spotlightColor="rgba(52, 211, 153, 0.2)"
              style={{ height: '100%' }}
            >
              <div className="card-icon" style={{ color: '#34d399' }}>
                <MapPin size={22} />
              </div>
              <h3>{content.cards.locationTitle}</h3>
              <p style={{ color: '#eef4ff', fontWeight: 600, marginBottom: 6 }}>
                {content.cards.locationCity}
              </p>
              <p>{content.cards.locationSub}</p>
            </SpotlightCard>
          </motion.div>

          <motion.div
            className="bento-span-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            <SpotlightCard
              className="bento-card"
              spotlightColor="rgba(139, 92, 246, 0.2)"
              style={{ height: '100%' }}
            >
              <div className="card-icon" style={{ color: '#a78bfa' }}>
                <Languages size={22} />
              </div>
              <h3>{content.cards.languagesTitle}</h3>
              <div className="lang-list">
                {content.cards.languages.map((l) => (
                  <div className="lang-item" key={l.name}>
                    <strong>{l.name}</strong>
                    <span>{l.level}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            className="bento-span-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.24 }}
          >
            <SpotlightCard
              className="bento-card"
              spotlightColor="rgba(249, 115, 22, 0.2)"
              style={{ height: '100%' }}
            >
              <div className="card-icon" style={{ color: '#fb923c' }}>
                <Users size={22} />
              </div>
              <h3>{content.cards.impactTitle}</h3>
              <div className="impact-value">{content.cards.impactValue}</div>
              <p>{content.cards.impactSub}</p>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
