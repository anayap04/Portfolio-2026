import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import '@fontsource/press-start-2p/latin-400.css';
import '@fontsource/vt323/latin-400.css';
import '@fontsource/nunito/latin-400.css';
import '@fontsource/nunito/latin-600.css';
import '@fontsource/nunito/latin-700.css';
import '@fontsource/nunito/latin-800.css';
import { useTranslation } from 'react-i18next';

import { QuestDialog } from './components/QuestDialog';
import {
  HOUSE_KEY_PREFIX,
  HOUSE_SEQUENCE,
  LOCALE_KEY,
  MOTION_KEY,
  THEME_KEY,
  type HouseDefinition,
  type HouseKey,
  type Locale,
  type MotionPreference,
  type Quest,
  isLocale,
  readStoredLocale,
  readStoredMotion,
  readStoredTheme,
  readVisitedHouses,
} from './constants/retro-portfolio';

const MapView = lazy(() =>
  import('./components/MapView').then(({ MapView: component }) => ({ default: component }))
);
const HouseView = lazy(() =>
  import('./components/HouseView').then(({ HouseView: component }) => ({ default: component }))
);

export default function App() {
  const { t, i18n } = useTranslation();
  const [locale, setLocale] = useState<Locale>(() => readStoredLocale());
  const [route, setRoute] = useState<string>(() => {
    const pathname = window.location.pathname || '/';
    return pathname === '/' ? `/${locale}` : pathname;
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => readStoredTheme());
  const [motionPreference, setMotionPreference] = useState<MotionPreference>(() => readStoredMotion());
  const [announce, setAnnounce] = useState('');
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const h1Ref = useRef<HTMLHeadingElement | null>(null);

  const segments = route.split('/').filter(Boolean);
  const activeLocale = isLocale(segments[0]) ? segments[0] : locale;
  const flow: Quest | null = segments[1] === 'consultancy' || segments[1] === 'portfolio' ? segments[1] : null;
  const houseKey = flow ? (segments[2] as HouseKey | undefined) : undefined;
  const isTitle = !flow && segments[0] === activeLocale && segments.length <= 1;
  const isMap = Boolean(flow) && !houseKey;
  const isHouse = Boolean(flow) && Boolean(houseKey);

  const localeOptions = useMemo<Array<{ code: Locale; label: string }>>(
    () => [
      { code: 'en', label: 'English' },
      { code: 'es', label: 'Español' },
    ],
    []
  );

  const houses: Record<HouseKey, HouseDefinition> = useMemo(
    () => ({
      services: { key: 'services', title: t('houses.services.name'), hint: t('houses.services.hint'), intro: t('houses.services.intro'), roofColor: '#87214b' },
      projects: { key: 'projects', title: t('houses.projects.name'), hint: t('houses.projects.hint'), intro: t('houses.projects.intro'), roofColor: '#164499' },
      experience: { key: 'experience', title: t('houses.experience.name'), hint: t('houses.experience.hint'), intro: t('houses.experience.intro'), roofColor: '#5a1878' },
      certifications: { key: 'certifications', title: t('houses.certifications.name'), hint: t('houses.certifications.hint'), intro: t('houses.certifications.intro'), roofColor: '#ffd700' },
      contact: { key: 'contact', title: t('houses.contact.name'), hint: t('houses.contact.hint'), intro: t('houses.contact.intro'), roofColor: '#a8175c' },
    }),
    [t]
  );

  const navigate = (nextPath: string) => {
    const normalized = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    setRoute(normalized);
    window.history.pushState(null, '', normalized);
  };

  const changeLocale = (nextLocale: Locale) => {
    setLocale(nextLocale);
    window.localStorage.setItem(LOCALE_KEY, nextLocale);
    void i18n.changeLanguage(nextLocale);

    const tail = route.split('/').slice(2).join('/');
    const targetPath = tail ? `/${nextLocale}/${tail}` : `/${nextLocale}`;
    navigate(targetPath);
  };

  const markVisitedHouse = (nextHouse: HouseKey) => {
    if (!flow) return;

    const visited = readVisitedHouses(flow);
    const nextVisited = visited.includes(nextHouse) ? visited : [...visited, nextHouse];
    window.sessionStorage.setItem(`${HOUSE_KEY_PREFIX}-${flow}`, JSON.stringify(nextVisited));
    setAnnounce(t('a11y.announceHouse', { house: nextHouse }));
  };

  useEffect(() => {
    const onPopState = () => setRoute(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const nextLocation = route === '/' ? `/${locale}` : route;
    if (!/^(\/en|\/es)(\/.*)?$/.test(nextLocation)) {
      navigate(`/${locale}`);
      return;
    }

    const nextLocaleFromRoute = nextLocation.split('/')[1];
    if (nextLocaleFromRoute && isLocale(nextLocaleFromRoute) && nextLocaleFromRoute !== locale) {
      setLocale(nextLocaleFromRoute);
    }

    const routeLocale = nextLocation.split('/').find(Boolean);
    if (routeLocale && isLocale(routeLocale) && routeLocale !== i18n.language) {
      void i18n.changeLanguage(routeLocale);
    }
  }, [route, locale, i18n]);

  useEffect(() => {
    document.documentElement.lang = activeLocale;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.body.dataset.theme = theme;
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme, activeLocale]);

  useLayoutEffect(() => {
    document.documentElement.dataset.motion = motionPreference;
    window.localStorage.setItem(MOTION_KEY, motionPreference);
  }, [motionPreference]);

  useEffect(() => {
    if (isTitle && dialogRef.current && typeof dialogRef.current.showModal === 'function') {
      dialogRef.current.showModal();
      titleRef.current?.focus();
    }
  }, [isTitle]);

  useEffect(() => {
    if (isHouse && houseKey && flow) {
      markVisitedHouse(houseKey);
    }
  }, [flow, houseKey, isHouse]);

  useEffect(() => {
    if (h1Ref.current) {
      h1Ref.current.focus();
    }
    if (flow || isTitle) {
      let pageTitle: string;
      if (isTitle) {
        pageTitle = t('start.title');
      } else if (isMap || !houseKey) {
        pageTitle = t('map.heading');
      } else {
        pageTitle = t(`houses.${houseKey}.name`);
      }
      document.title = `${pageTitle} · Paola Anaya`;
      setAnnounce(t('a11y.announcePage', { page: pageTitle }));
    }
  }, [route, flow, houseKey, isMap, isTitle, t]);

  const visited = useMemo(() => readVisitedHouses(flow), [flow, route]);
  const xpCount = visited.length;
  const xpMax = HOUSE_SEQUENCE.length;
  const mapTitle = flow === 'consultancy' ? t('map.titleConsultancy') : t('map.titlePortfolio');
  const worldText = flow === 'consultancy' ? t('map.worldConsultancy') : t('map.worldPortfolio');
  const introText = t('map.intro');

  const handleQuestSelection = (nextQuest: Quest) => {
    const nextPath = `/${activeLocale}/${nextQuest}`;
    navigate(nextPath);
    dialogRef.current?.close();
  };

  return (
    <>
      {!isTitle && <a href="#main-content" className="skip-link">{t('a11y.skipToContent')}</a>}
      <div aria-live="polite" className="sr-only">{announce}</div>

      {isTitle && (
        <QuestDialog
          activeLocale={activeLocale}
          dialogRef={dialogRef}
          titleRef={titleRef}
          localeOptions={localeOptions}
          changeLocale={changeLocale}
          motionPreference={motionPreference}
          setMotionPreference={setMotionPreference}
          handleQuestSelection={handleQuestSelection}
          t={t}
        />
      )}

      {!isTitle && (
        <Suspense fallback={<main id="main-content" tabIndex={-1} className="screen-loading"><output>{t('a11y.loading')}</output></main>}>
          {isMap && (
            <MapView
              activeLocale={activeLocale}
              flow={flow as Quest}
              theme={theme}
              navigate={navigate}
              localeOptions={localeOptions}
              changeLocale={changeLocale}
              setTheme={setTheme}
              visited={visited}
              houses={houses}
              h1Ref={h1Ref}
              xpCount={xpCount}
              xpMax={xpMax}
              mapTitle={mapTitle}
              worldText={worldText}
              introText={introText}
              t={t}
            />
          )}
          {isHouse && (
            <HouseView
              activeLocale={activeLocale}
              flow={flow as Quest}
              theme={theme}
              navigate={navigate}
              setTheme={setTheme}
              currentHouse={houses[houseKey as HouseKey]}
              houseKey={houseKey as HouseKey}
              houses={houses}
              visited={visited}
              h1Ref={h1Ref}
              t={t}
            />
          )}
        </Suspense>
      )}
    </>
  );
}
