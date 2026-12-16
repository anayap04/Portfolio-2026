import type { Ref } from 'react';

import { isMotionPreference, type Locale, type MotionPreference, type Quest } from '../constants/retro-portfolio';

type LocaleOption = {
  code: Locale;
  label: string;
};

type QuestDialogProps = Readonly<{
  activeLocale: Locale;
  dialogRef: Ref<HTMLDialogElement>;
  titleRef: Ref<HTMLHeadingElement>;
  localeOptions: readonly Readonly<LocaleOption>[];
  changeLocale: (nextLocale: Locale) => void;
  motionPreference: MotionPreference;
  setMotionPreference: (preference: MotionPreference) => void;
  handleQuestSelection: (nextQuest: Quest) => void;
  t: (key: string, options?: Record<string, unknown>) => string;
}>;

export function QuestDialog({
  activeLocale,
  dialogRef,
  titleRef,
  localeOptions,
  changeLocale,
  motionPreference,
  setMotionPreference,
  handleQuestSelection,
  t,
}: QuestDialogProps) {
  return (
    <div className="crt-screen">
      <dialog ref={dialogRef} aria-modal="true" aria-labelledby="quest-title" aria-describedby="quest-description" onCancel={(event) => event.preventDefault()} className="quest-dialog">
        <main id="main-content">
          <p className="quest-kicker"><span aria-hidden="true">◆ </span>{t('start.kicker')}<span aria-hidden="true"> ◆</span></p>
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
                  aria-pressed={activeLocale === option.code}
                  lang={option.code}
                  onClick={() => changeLocale(option.code)}
                >
                  {option.code.toUpperCase()}
                  <span className="sr-only"> ({option.label})</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="motion-setting">
            <label htmlFor="motion-preference">{t('start.motion.label')}</label>
            <select
              id="motion-preference"
              value={motionPreference}
              onChange={(event) => {
                const nextPreference = event.currentTarget.value;
                if (!isMotionPreference(nextPreference)) throw new Error('Invalid motion preference');
                setMotionPreference(nextPreference);
              }}
            >
              <option value="system">{t('start.motion.system')}</option>
              <option value="reduce">{t('start.motion.reduce')}</option>
              <option value="full">{t('start.motion.full')}</option>
            </select>
          </div>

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
