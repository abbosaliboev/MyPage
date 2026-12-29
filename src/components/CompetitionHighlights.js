import { FiArrowUpRight, FiFileText, FiCalendar, FiUsers } from 'react-icons/fi';
import AwardBadge from './AwardBadge';
import { useLanguage } from '../context/LanguageContext';
import { tr } from '../i18n/data';

const FLAGS = { KR: '🇰🇷', FR: '🇫🇷', CN: '🇨🇳' };

export default function CompetitionHighlights({ programs, onOpen }) {
  const { language, t } = useLanguage();
  const gold = programs.filter((item) => item.awardTier === 'gold').length;
  const silver = programs.filter((item) => item.awardTier === 'silver').length;

  return (
    <section className="competition-section" aria-labelledby="competition-heading">
      <div className="competition-heading">
        <div>
          <p className="section-eyebrow">{t.competitions.eyebrow}</p>
          <h2 id="competition-heading">{t.home.globalPrograms}</h2>
          <p className="text-muted mb-0">{t.competitions.intro}</p>
        </div>
        <div className="competition-counts" aria-label={t.competitions.results}>
          <span><strong>{programs.length}</strong>{t.competitions.events}</span>
          <span className="competition-counts__gold"><strong>{gold}</strong>{t.competitions.gold}</span>
          <span className="competition-counts__silver"><strong>{silver}</strong>{t.competitions.silver}</span>
        </div>
      </div>

      <div className="competition-grid">
        {programs.map((item) => (
          <article className={`competition-card competition-card--${item.awardTier}`} key={item.id}>
            <div className="competition-card__top">
              <span className="competition-event">{item.event}</span>
              <AwardBadge tier={item.awardTier}>{t.competitions[`${item.awardTier}Award`] || tr(item.award, language)}</AwardBadge>
            </div>
            <p className="competition-location">
              <span aria-hidden="true">{FLAGS[item.countryCode]}</span>
              <strong>{tr(item.country, language)}</strong>
              <span>· {tr(item.city, language)}</span>
            </p>
            <h3>{item.project}</h3>
            <p className="competition-summary">{tr(item.summary, language)}</p>

            <dl className="competition-facts">
              <div>
                <dt><FiCalendar aria-hidden="true" />{t.labels.date}</dt>
                <dd>{tr(item.date, language)}</dd>
              </div>
              {item.role && <div><dt>{t.labels.role}</dt><dd>{tr(item.role, language)}</dd></div>}
              <div className="competition-facts__wide">
                <dt><FiUsers aria-hidden="true" />{item.members ? t.competitions.team : t.competitions.teamName}</dt>
                <dd>{item.members
                  ? item.members.join(' · ')
                  : <><strong>{item.teamName}</strong> · {tr(item.teamDescription, language)}</>}
                </dd>
              </div>
              {item.presentation && (
                <div className="competition-facts__wide">
                  <dt><FiFileText aria-hidden="true" />{t.competitions.presentation}</dt>
                  <dd>{tr(item.presentation, language)}</dd>
                </div>
              )}
            </dl>

            <div className="competition-actions">
              {item.link && <a href={item.link} target="_blank" rel="noopener noreferrer">{t.labels.viewProject}<FiArrowUpRight aria-hidden="true" /></a>}
              {item.certificate && <button type="button" onClick={() => onOpen(item.certificate, tr(item.title, language))}>{t.competitions.viewAward}</button>}
              {item.poster && <button type="button" onClick={() => onOpen(item.poster, tr(item.title, language))}>{t.labels.viewPoster}</button>}
            </div>
            <details className="competition-details">
              <summary>{t.competitions.details}</summary>
              <p>{tr(item.description, language)}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
