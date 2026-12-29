import { useLanguage } from '../context/LanguageContext';

export default function FocusTags() {
  const { t } = useLanguage();
  return (
    <div className="focus-tags" aria-label={t.focus.title}>
      <span>{t.focus.robotics}</span>
      <span>{t.focus.vla}</span>
      <span>{t.focus.robotVision}</span>
      <span>{t.focus.computerVision}</span>
    </div>
  );
}
