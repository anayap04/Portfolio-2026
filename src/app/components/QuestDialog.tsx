import type { Ref } from 'react';
import { Text } from '@anayap10/pika-ui';

import type { Locale, Quest } from '../constants/retro-portfolio';

type LocaleOption = {
  code: Locale;
  label: string;
  short: string;
};

type QuestDialogProps = Readonly<{
  activeLocale: Locale;
  dialogRef: Ref<HTMLDialogElement>;
  titleRef: Ref<HTMLHeadingElement>;
  localeOptions: readonly Readonly<LocaleOption>[];
  changeLocale: (nextLocale: Locale) => void;
  handleQuestSelection: (nextQuest: Quest) => void;
  t: (key: string, options?: Record<string, unknown>) => string;
}>;

export function QuestDialog({
  activeLocale,
  dialogRef,
  titleRef,
  localeOptions,
  changeLocale,
  handleQuestSelection,
  t,
}: QuestDialogProps) {
  return (
    <div className="crt-screen">
      <dialog ref={dialogRef} aria-modal="true" aria-labelledby="quest-title" aria-describedby="quest-description" onCancel={(event) => event.preventDefault()} className="quest-dialog">
        <main id="main-content">
          <Text className="quest-kicker"><span aria-hidden="true">◆ </span>{t('start.kicker')}<span aria-hidden="true"> ◆</span></Text>
          <h1 id="quest-title" ref={titleRef} tabIndex={-1} className="quest-title" aria-label={t('start.title')}>{t('start.title')}</h1>
          <p id="quest-description" className="quest-description">{t('start.intro')}</p>

          <fieldset className="quest-group">
            <legend className="sr-only">{t('hud.langGroup')}</legend>
            <div className="lang-switch-row">
              {localeOptions.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  className={activeLocale === option.code ? 'lang-pill selected' : 'lang-pill'}
                  aria-label={option.label}
                  aria-pressed={activeLocale === option.code}
                  lang={option.code}
                  onClick={() => changeLocale(option.code)}
                >
                  {option.code.toUpperCase()}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="quest-group">
            <legend className="sr-only">{t('start.title')}</legend>
            <div className="quest-choice-grid">
              {(['consultancy', 'portfolio'] as Quest[]).map((quest) => (
                <button key={quest} type="button" className="quest-choice" onClick={() => handleQuestSelection(quest)}>
                  <span className="quest-number" aria-hidden="true">{quest === 'consultancy' ? '1P' : '2P'}</span>
                  <span className="quest-heading">{t(`start.${quest}.title`)}</span>
                  <span className="quest-copy">{t(`start.${quest}.description`)}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </main>
      </dialog>
    </div>
  );
}
