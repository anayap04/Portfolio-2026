import { Badge } from '@anayap10/pika-ui';

import { HOUSE_SEQUENCE, type HouseDefinition, type HouseKey, type Locale, type Quest } from '../constants/retro-portfolio';

type HouseNavigationProps = Readonly<{
  activeLocale: Locale;
  flow: Quest;
  houses: Readonly<Record<HouseKey, HouseDefinition>>;
  visited: readonly HouseKey[];
  currentHouse?: HouseKey;
  t: (key: string, options?: Record<string, unknown>) => string;
}>;

export function HouseNavigation({ activeLocale, flow, houses, visited, currentHouse, t }: HouseNavigationProps) {
  return (
    <nav aria-label={t('map.heading')}>
      <ul className="house-grid">
        {HOUSE_SEQUENCE.map((houseId) => {
          const item = houses[houseId];
          return (
            <li key={houseId} className="house-item">
              <a
                href={`/${activeLocale}/${flow}/${houseId}`}
                className="house-link"
                aria-label={item.title}
                aria-current={houseId === currentHouse ? 'page' : undefined}
              >
                <span className="house-roof" style={{ background: item.roofColor }} aria-hidden="true" />
                <span className="house-body" aria-hidden="true" />
                <span className="house-door" aria-hidden="true" />
                <div className="house-plate">
                  <h2 className="house-name">{item.title}</h2>
                  <p className="house-hint">{item.hint}</p>
                </div>
                {(houseId === currentHouse || visited.includes(houseId)) && <Badge className="house-badge">{t('map.visitedBadge')}</Badge>}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
