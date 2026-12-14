import { t } from '../i18n.js'
import { actions } from '../store.js'
import { stageForDay, nextDayNumber } from '../content.js'

const BADGES = [
  { at: 1, key: 'progress.badge.first', emoji: '👣' },
  { at: 7, key: 'progress.badge.week', emoji: '🚶' },
  { at: 14, key: 'progress.badge.fortnight', emoji: '🧭' },
  { at: 30, key: 'progress.badge.month', emoji: '🧗' },
  { at: 100, key: 'progress.badge.hundred', emoji: '💯' }
]

export default function Progress({ course, doneDays, progress, onBack }) {
  const lang = course ? course.language : 'en'
  const total = course ? course.totalDays : 365
  const stage = course ? stageForDay(course, nextDayNumber(course, doneDays)) : null

  const bests = progress ? Object.values(progress.quizBest || {}) : []
  const bestQuiz = bests.length ? Math.max(...bests) : null

  const mapDays = course ? course.days.map((d) => d.day) : []

  function reset() {
    if (window.confirm(t(lang, 'progress.resetConfirm'))) {
      actions.resetAll()
      window.location.reload()
    }
  }

  return (
    <div className="container">
      <div className="page-head">
        <button className="btn btn-ghost small" onClick={onBack}>
          ← {t(lang, 'common.back')}
        </button>
        <h1>📈 {t(lang, 'progress.title')}</h1>
      </div>

      <div className="stat-row">
        <div className="card stat-card">
          <p className="eyebrow">{t(lang, 'progress.daysDone')}</p>
          <p className="stat">
            {doneDays.length} <span className="muted">/ {total}</span>
          </p>
        </div>
        <div className="card stat-card">
          <p className="eyebrow">{t(lang, 'progress.bestQuiz')}</p>
          <p className="stat">{bestQuiz != null ? `${bestQuiz}%` : '—'}</p>
        </div>
        <div className="card stat-card">
          <p className="eyebrow">{t(lang, 'progress.stageNow')}</p>
          <p className="stat small-stat">{stage ? stage.name : '—'}</p>
        </div>
      </div>

      <section className="card">
        <h3>{t(lang, 'progress.map')}</h3>
        <div className="journey-map">
          {mapDays.map((d) => (
            <span
              key={d}
              className={doneDays.includes(d) ? 'map-cell done' : 'map-cell'}
              title={`${t(lang, 'home.day')} ${d}`}
            >
              {d}
            </span>
          ))}
        </div>
        <p className="muted small">
          {course ? course.title : ''} · {mapDays.length} {t(lang, 'nav.home').toLowerCase()}
        </p>
      </section>

      <section className="card">
        <h3>{t(lang, 'progress.badges')}</h3>
        <div className="badges">
          {BADGES.map((b) => {
            const earned = doneDays.length >= b.at
            return (
              <div key={b.at} className={earned ? 'badge earned' : 'badge'}>
                <span className="badge-emoji">{b.emoji}</span>
                <strong>{t(lang, b.key)}</strong>
                <span className="muted small">
                  {b.at} {t(lang, 'progress.daysDone').toLowerCase()}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      <p className="gentle-note">💚 {t(lang, 'progress.noPressure')}</p>

      <div className="row">
        <button className="btn btn-danger-ghost" onClick={reset}>
          {t(lang, 'progress.reset')}
        </button>
      </div>
    </div>
  )
}
