import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, MapPin, Sparkles, Users } from 'lucide-react';
import type { ContentSchema, Lang } from '../data/content';
import { AVATAR_SRC, LINKEDIN_URL, MENTORSHIP_URLS } from '../config';
import { SpotlightCard } from './SpotlightCard';
import { LinkedInIcon } from './LinkedInIcon';

const RIBBON_BAR_COLORS = [
  '#34d399',
  '#22d3ee',
  '#38bdf8',
  '#6366f1',
  '#8b5cf6',
  '#a855f7',
  '#d946ef',
  '#ec4899',
  '#f43f5e',
  '#f97316',
  '#fb923c',
  '#facc15',
];

interface HeroProps {
  lang: Lang;
  content: ContentSchema['hero'];
}

export function Hero({ lang, content }: HeroProps) {
  return (
    <section id="top" className="hero">
      <div className="spectral-ribbons" aria-hidden="true">
        <span className="ribbon ribbon-1" />
        <span className="ribbon ribbon-2" />
        <span className="ribbon ribbon-3" />
        <span className="ribbon ribbon-4" />
        <span className="ribbon ribbon-5" />
      </div>

      <div className="container">
        <div className="hero__grid">
          <div>
            <motion.div
              className="status-pill"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="status-dot" aria-hidden="true" />
              <span>{content.status}</span>
            </motion.div>

            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              <span>{content.name}</span>
              <br />
              <span className="gradient-text">{content.lastName}</span>
            </motion.h1>

            <motion.div
              className="hero__role"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              <Code2 size={17} />
              <span>{content.roleLine}</span>
            </motion.div>

            <motion.p
              className="hero__subtitle"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
            >
              {content.subtitle}
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
            >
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

              <a
                href={MENTORSHIP_URLS[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Sparkles size={17} />
                <span>{content.secondaryCta}</span>
                <ArrowUpRight size={16} />
              </a>
            </motion.div>

            <motion.div
              className="hero__meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.36 }}
            >
              <span className="hero__meta-item">
                <MapPin size={15} color="#22d3ee" />
                {content.locationLabel}
              </span>
              <span className="hero__meta-item">
                <Users size={15} color="#ec4899" />
                {content.followersLabel}
              </span>
            </motion.div>
          </div>

          <motion.div
            className="portrait-stage"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="portrait-ring">
              <div className="portrait-card">
                {AVATAR_SRC ? (
                  <>
                    <img
                      src={AVATAR_SRC}
                      alt={content.portraitCaption}
                      className="portrait-card__photo"
                    />
                    <div className="portrait-card__scrim" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <div className="portrait-card__bg-bars" aria-hidden="true">
                      {RIBBON_BAR_COLORS.map((color, idx) => (
                        <span
                          key={color}
                          style={{
                            color,
                            animationDelay: `${-idx * 0.45}s`,
                            animationDuration: `${4.2 + (idx % 4) * 0.9}s`,
                          }}
                        />
                      ))}
                    </div>

                    <div className="portrait-card__monogram-wrap">
                      <motion.div
                        className="portrait-card__orb"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <span className="portrait-card__initials">VS</span>
                      </motion.div>
                    </div>
                  </>
                )}

                <div className="portrait-card__footer">
                  <div className="portrait-card__name">{content.portraitCaption}</div>
                  <div className="portrait-card__meta">{content.portraitMeta}</div>
                </div>
              </div>
            </div>

            <motion.div
              className="floating-chip floating-chip--top"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#22d3ee',
                  boxShadow: '0 0 10px #22d3ee',
                }}
              />
              {content.floatingChips.top}
            </motion.div>

            <motion.div
              className="floating-chip floating-chip--bottom"
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#ec4899',
                  boxShadow: '0 0 10px #ec4899',
                }}
              />
              {content.floatingChips.bottom}
            </motion.div>
          </motion.div>
        </div>

        <div className="stats-strip">
          {content.stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 + index * 0.08 }}
            >
              <SpotlightCard
                className="stat-card"
                spotlightColor={
                  stat.accent === 'cyan'
                    ? 'rgba(34, 211, 238, 0.2)'
                    : stat.accent === 'violet'
                      ? 'rgba(139, 92, 246, 0.22)'
                      : stat.accent === 'magenta'
                        ? 'rgba(236, 72, 153, 0.2)'
                        : 'rgba(249, 115, 22, 0.2)'
                }
              >
                <div className={`stat-card__value stat-card__value--${stat.accent}`}>
                  {stat.value}
                </div>
                <div className="stat-card__label">{stat.label}</div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
