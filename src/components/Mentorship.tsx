import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Compass,
  GitPullRequest,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { ContentSchema, Lang, MentorshipTopic } from '../data/content';
import { MENTORSHIP_URLS } from '../config';
import { SpotlightCard } from './SpotlightCard';

const ICON_MAP: Record<MentorshipTopic['icon'], typeof Code2> = {
  code: Code2,
  git: GitPullRequest,
  compass: Compass,
  layers: Layers,
  terminal: Terminal,
  sparkles: Sparkles,
};

interface MentorshipProps {
  lang: Lang;
  content: ContentSchema['mentorship'];
}

export function Mentorship({ lang, content }: MentorshipProps) {
  return (
    <section id="mentorship" className="section">
      <div className="container">
        <motion.div
          className="mentorship-shell"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65 }}
        >
          <div className="section-header" style={{ marginBottom: 36 }}>
            <div className="eyebrow" style={{ color: '#f472b6' }}>
              <span className="eyebrow-dot" />
              <span>{content.eyebrow}</span>
            </div>
            <h2 className="section-title">
              {content.titleStart} <span className="gradient-text">{content.titleHighlight}</span>
            </h2>
            <p className="section-subtitle">{content.subtitle}</p>
          </div>

          <div className="platform-grid">
            {content.platforms.map((platform) => {
              const isExternalMentor = platform.name.includes('OpenMentor');
              const cardContent = (
                <>
                  <div className="platform-card__top">
                    <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {platform.name}
                      {isExternalMentor && <ArrowUpRight size={16} color={platform.accent} />}
                    </h3>
                    <span className="platform-card__period">{platform.period}</span>
                  </div>
                  <p>{platform.note}</p>
                </>
              );

              if (isExternalMentor) {
                return (
                  <a
                    key={platform.name}
                    href={MENTORSHIP_URLS[lang]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="platform-card"
                    style={{
                      borderLeft: `3px solid ${platform.accent}`,
                      display: 'block',
                      transition: 'transform 0.2s ease, border-color 0.2s ease',
                    }}
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <div
                  className="platform-card"
                  key={platform.name}
                  style={{ borderLeft: `3px solid ${platform.accent}` }}
                >
                  {cardContent}
                </div>
              );
            })}
          </div>

          <h3 className="topics-heading">{content.topicsTitle}</h3>

          <div className="topics-grid">
            {content.topics.map((topic, index) => {
              const Icon = ICON_MAP[topic.icon];
              return (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  <SpotlightCard
                    className="topic-card"
                    spotlightColor={`${topic.accent}2e`}
                    style={{ height: '100%' }}
                  >
                    <div
                      className="card-icon"
                      style={{
                        color: topic.accent,
                        marginBottom: 14,
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <h4>{topic.title}</h4>
                    <p>{topic.description}</p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>

          <div className="mentorship-cta-bar">
            <div>
              <h4>{content.ctaTitle}</h4>
              <p>{content.ctaSubtitle}</p>
            </div>
            <a
              href={MENTORSHIP_URLS[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Sparkles size={18} />
              <span>{content.ctaButton}</span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
