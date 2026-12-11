import type { Dispatch, Ref, SetStateAction } from 'react';
import { Button, ButtonGroup, Card, Text } from '@anayap10/pika-ui';

import type { HouseDefinition, HouseKey, Locale, Quest } from '../constants/retro-portfolio';
import { HouseNavigation } from './HouseNavigation';

type LocaleOption = {
  code: Locale;
  label: string;
};

type MapViewProps = Readonly<{
  activeLocale: Locale;
  flow: Quest;
  theme: 'light' | 'dark';
  navigate: (nextPath: string) => void;
  localeOptions: readonly LocaleOption[];
  changeLocale: (nextLocale: Locale) => void;
  setTheme: Dispatch<SetStateAction<'light' | 'dark'>>;
  visited: readonly HouseKey[];
  houses: Readonly<Record<HouseKey, HouseDefinition>>;
  h1Ref: Ref<HTMLHeadingElement>;
  xpCount: number;
  xpMax: number;
  mapTitle: string;
  worldText: string;
  introText: string;
  t: (key: string, options?: Record<string, unknown>) => string;
}>;

export function MapView({
  activeLocale,
  flow,
  theme,
  navigate,
  localeOptions,
  changeLocale,
  setTheme,
  visited,
  houses,
  h1Ref,
  xpCount,
  xpMax,
  mapTitle,
  worldText,
  introText,
  t,
}: MapViewProps) {
  return (
    <div className="page-shell map-page">
      <header className="hud">
        <div className="avatar-block">
          <div className="avatar-sprite" aria-hidden="true" />
          <div>
            <div className="avatar-name">PAOLA ANAYA</div>
            <div className="avatar-role">{t('hud.role')}</div>
          </div>
        </div>

        <div className="hud-actions">
          <Button type="button" variant="accent" onClick={() => navigate(`/${activeLocale}`)}>
            {t('hud.changeQuest')}
          </Button>
          <Button type="button" variant="secondary" aria-pressed={theme === 'dark'} onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}>
            {t('hud.night')}
          </Button>
          <ButtonGroup aria-label={t('hud.langGroup')}>
            {localeOptions.map((option) => (
              <Button
                key={option.code}
                type="button"
                lang={option.code}
                aria-pressed={activeLocale === option.code}
                variant={activeLocale === option.code ? 'primary' : 'secondary'}
                onClick={() => changeLocale(option.code)}
              >
                {activeLocale === option.code && <span aria-hidden="true">◆ </span>}
                {option.code.toUpperCase()}
                <span className="sr-only"> ({option.label})</span>
              </Button>
            ))}
          </ButtonGroup>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="content-frame">
        <HouseNavigation activeLocale={activeLocale} flow={flow} houses={houses} visited={visited} t={t} />

        <div className="hud-stats" aria-label={t('hud.visited')}>
          <div className="xp-bar" aria-hidden="true">
            {Array.from({ length: xpMax }, (_, index) => ({ id: `xp-segment-${index + 1}`, position: index })).map((segment) => (
              <span key={segment.id} className={segment.position < xpCount ? 'xp-segment filled' : 'xp-segment'} />
            ))}
          </div>
          <div className="xp-label">
            {t('hud.visited')} {xpCount}/{xpMax}
          </div>
        </div>

        <div className="map-intro">
          <Text className="kicker">{worldText}</Text>
          <h1 ref={h1Ref} tabIndex={-1} className="page-title">{mapTitle}</h1>
          <p className="page-subtitle">{introText}</p>
        </div>

        <section className="map-grid" aria-labelledby="player-name" aria-describedby="player-stats player-bio">
          <Card className="player-card">
            <div className="pixel-sprite large-sprite" aria-hidden="true" />
            <Text className="player-label">{t('player.label')}</Text>
            <h2 id="player-name" className="player-name">Paola Anaya</h2>
            <p className="player-pronouns">{t('hero.pronouns')}</p>
            <dl id="player-stats" className="player-stats">
              <div><dt>{t('player.class')}</dt><dd>{t('player.classValue')}</dd></div>
              <div><dt>{t('player.base')}</dt><dd>CDMX</dd></div>
              <div><dt>{t('player.level')}</dt><dd>{t('player.levelValue')}</dd></div>
            </dl>
            <p id="player-bio">{t('about.bio')}</p>
          </Card>

        </section>

      </main>
    </div>
  );
}
