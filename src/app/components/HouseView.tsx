import type { Dispatch, Ref, SetStateAction } from 'react';
import { Badge, Button, Card, Tag } from '@anayap10/pika-ui';

import type { HouseDefinition, HouseKey, Locale, Quest } from '../constants/retro-portfolio';
import { HouseNavigation } from './HouseNavigation';

type HouseViewProps = Readonly<{
  activeLocale: Locale;
  flow: Quest;
  theme: 'light' | 'dark';
  navigate: (nextPath: string) => void;
  setTheme: Dispatch<SetStateAction<'light' | 'dark'>>;
  currentHouse: HouseDefinition;
  houseKey: HouseKey;
  houses: Readonly<Record<HouseKey, HouseDefinition>>;
  visited: readonly HouseKey[];
  h1Ref: Ref<HTMLHeadingElement>;
  t: (key: string, options?: Record<string, unknown>) => string;
}>;

export function HouseView({
  activeLocale,
  flow,
  theme,
  navigate,
  setTheme,
  currentHouse,
  houseKey,
  houses,
  visited,
  h1Ref,
  t,
}: HouseViewProps) {
  return (
    <div className="page-shell house-page">
      <header className="hud">
        <div className="avatar-block">
          <div className="avatar-sprite" aria-hidden="true" />
          <div>
            <div className="avatar-name">PAOLA ANAYA</div>
            <div className="avatar-role">{t('hud.role')}</div>
          </div>
        </div>
        <div className="hud-actions">
          <Button type="button" variant="secondary" onClick={() => navigate(`/${activeLocale}/${flow}`)}>{t('hud.backMap')}</Button>
          <Button type="button" variant="accent" onClick={() => navigate(`/${activeLocale}`)}>{t('hud.changeQuest')}</Button>
          <Button type="button" variant="secondary" aria-pressed={theme === 'dark'} onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}>{t('hud.night')}</Button>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="content-frame">
        <HouseNavigation activeLocale={activeLocale} flow={flow} houses={houses} visited={visited} currentHouse={houseKey} t={t} />
        <nav className="breadcrumbs" aria-label={t('hud.breadcrumb')}>
          <a href={`/${activeLocale}/${flow}`}>{t('map.heading')}</a>
          <span>›</span>
          <span aria-current="page">{currentHouse.title}</span>
        </nav>

        <article className="dialogue-box" style={{ ['--house-accent' as string]: currentHouse.roofColor }}>
          <span className="speaker-tag" aria-hidden="true">PAOLA</span>
          <p>{t('hud.youAreHere')}</p>
          <h1 ref={h1Ref} tabIndex={-1} className="dialogue-title">{currentHouse.title}</h1>
          <p className="page-subtitle">{currentHouse.intro}</p>
          <span className="dialogue-caret" aria-hidden="true">▼</span>
        </article>

        {houseKey === 'services' && (() => {
          const items = t('services.items', { returnObjects: true }) as unknown as Array<{ title: string; description: string; tags: string[] }>;
          return (
            <div className="service-grid">
              {items.map((item) => (
                <Card key={item.title} className="service-card">
                  <Badge>{item.title}</Badge>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <div className="tag-list">
                    {item.tags.map((tag) => <Tag key={`${item.title}-${tag}`} label={tag} />)}
                  </div>
                </Card>
              ))}
            </div>
          );
        })()}

        {houseKey === 'projects' && (() => {
          const projects = t('projects.list', { returnObjects: true }) as unknown as Array<{ name: string; description: string; tech: string[]; link: string; github: string }>;
          return (
            <div className="project-grid">
              {projects.map((project, index) => (
                <Card key={project.name} className="project-card">
                  <Badge>{t('projects.stage', { number: index + 1 })}</Badge>
                  <h2>{project.name}</h2>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.tech.map((item) => (
                      <Tag key={item} label={item} />
                    ))}
                  </div>
                  <div className="dual-link-row">
                    <a href={project.link} target="_blank" rel="noreferrer">
                      {t('projects.liveSite')} <span aria-hidden="true">↗</span>
                      <span className="sr-only">: {project.name} ({t('a11y.opensNewTab')})</span>
                    </a>
                    <a href={project.github} target="_blank" rel="noreferrer">
                      {t('projects.github')} <span aria-hidden="true">↗</span>
                      <span className="sr-only">: {project.name} ({t('a11y.opensNewTab')})</span>
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          );
        })()}

        {houseKey === 'experience' && (() => {
          const highlights = Object.values(t('about.highlights', { returnObjects: true }) as unknown as Record<string, { title: string; description: string }>);
          const timeline = t('experience.timeline', { returnObjects: true }) as unknown as Array<{ period: string; role: string; company: string; location: string; description: string; achievements: string[] }>;
          return (
            <div className="timeline-wrap">
              <div className="power-up-grid">
                {highlights.map((highlight) => (
                  <Card key={highlight.title} className="power-card">
                    <h2>{highlight.title}</h2>
                    <p>{highlight.description}</p>
                  </Card>
                ))}
              </div>
              <h2 className="sr-only">{t('experience.timelineTitle')}</h2>
              <ol className="timeline">
                {timeline.map((job, index) => (
                  <li key={`${job.company}-${job.period}`} className="timeline-item">
                    <Badge>{t('experience.level', { number: index + 1 })}</Badge>
                    <div className="timeline-period">{job.period}</div>
                    <div className="timeline-card">
                      <h3>{job.role}</h3>
                      <p>{job.company} · {job.location}</p>
                      <p>{job.description}</p>
                      <ul>
                        {job.achievements.map((achievement) => (
                          <li key={achievement}><span aria-hidden="true">◆ </span>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          );
        })()}

        {houseKey === 'certifications' && (() => {
          const skills = t('about.skills.items', { returnObjects: true }) as unknown as string[];
          return (
            <div className="certification-layout">
              <div className="industry-card-row">
                {(['studies', 'certifications', 'languages'] as const).map((category) => {
                  const items = t(`certifications.${category}Items`, { returnObjects: true }) as unknown as string[];
                  return (
                    <Card key={category}>
                      <h2>{t(`certifications.${category}`)}</h2>
                      <ul>
                        {items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </Card>
                  );
                })}
              </div>
              <section aria-label={t('about.skills.title')}>
                <ul className="tag-cloud">
                  {skills.map((skill) => (
                    <li key={skill}><span className="tag">{skill}</span></li>
                  ))}
                </ul>
              </section>
            </div>
          );
        })()}

        {houseKey === 'contact' && (
          <div className="contact-layout">
            <Card className="contact-card">
              <address>
                <dl>
                  <div><dt>{t('contact.email')}</dt><dd><a href="mailto:anayap04@outlook.com">anayap04@outlook.com</a></dd></div>
                  <div><dt>{t('contact.location')}</dt><dd>{t('contact.locationValue')}</dd></div>
                  <div><dt>GitHub</dt><dd><a href="https://github.com/anayap04" target="_blank" rel="noreferrer">{t('contact.githubCta')} <span aria-hidden="true">↗</span><span className="sr-only"> ({t('a11y.opensNewTab')})</span></a></dd></div>
                  <div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/in/pandrea04/" target="_blank" rel="noreferrer">{t('contact.linkedinCta')} <span aria-hidden="true">↗</span><span className="sr-only"> (LinkedIn, {t('a11y.opensNewTab')})</span></a></dd></div>
                </dl>
              </address>
            </Card>
            <a href={`mailto:anayap04@outlook.com?subject=${encodeURIComponent(flow === 'consultancy' ? t('contact.subjectConsultancy') : t('contact.subjectPortfolio'))}`} className="mail-button">{t('contact.cta')} <span aria-hidden="true">✉</span></a>
            <aside className="status-box">{t('contact.availability')}</aside>
          </div>
        )}

        <section className="glossary-wrap">
          <h2>{t('glossaryTitle')}</h2>
          <ul className="glossary">
            {(t('glossary', { returnObjects: true }) as unknown as Array<{ abbr: string; full: string; lang?: string }>).map((term) => (
              <li key={term.abbr}><strong>{term.abbr}</strong> <span lang={term.lang}>{term.full}</span></li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
