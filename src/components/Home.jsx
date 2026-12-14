import { t } from '../i18n.js'
import { stageForDay, nextDayNumber, availableGoalIds, getGoal } from '../content.js'
import { useStore } from '../store.js'

export default function Home({
  course,
  goal,
  doneDays,
  translated,
  onStartDay,
  onProgress,
  onSkills,
  onGoals
}) {
  const { profile } = useStore()
  const lang = profile.lang

  if (!course) {
    const available = availableGoalIds().map(getGoal).filter(Boolean)
    return (
      <div className="container">
        <section className="card empty-state">
          <div className="empty-emoji">🧭</div>
          <h2>{t(lang, 'goal.noCourseTitle')}</h2>
          <p className="muted">{t(lang, 'goal.noCourseSub')}</p>
          <p className="muted small">{t(lang, 'goal.suggested')}:</p>
          <div className="featured-goals">
            {available.map((g) => (
              <span key={g.id} className="goal-pill static">
                <span>{g.emoji}</span> {g.names[lang] || g.names.en}
              </span>
            ))}
          </div>
          <div className="row">
            <button className="btn btn-primary" onClick={onGoals}>
              {t(lang, 'nav.goals')}
            </button>
          </div>
        </section>
      </div>
    )
  }

  const currentDay = nextDayNumber(course, doneDays)
  const availableDays = course.days.map((d) => d.day)
  const maxAvailable = Math.max(...availableDays)
  const allDone = !availableDays.some((d) => !doneDays.includes(d))
  const todays = course.days.find((d) => d.day === currentDay)
  const stage = stageForDay(course, currentDay)
  const pct = Math.round((doneDays.length / (course.totalDays || 365)) * 100)

  // week strip: the7-day window containing the current day
  const weekStart = Math.floor((currentDay - 1) / 7) * 7 + 1
  const weekDays = Array.from({ length: 7 }, (_, i) => weekStart + i).filter(
    (d) => d <= maxAvailable
  )

  const wasDone = todays && doneDays.includes(todays.day)

  return (
    <div className="container">
      <section className="hero-row">
        <div>
          <p className="eyebrow">
            {goal ? `${goal.emoji} ${goal.names[lang] || goal.names.en}` : ''}
            {stage ? ` · ${t(lang, 'home.stage')}: ${stage.name}` : ''}
          </p>
          <h1>{course.title}</h1>
          <p className="muted">{course.tagline}</p>
        </div>
        <div className="ring" aria-label={`${pct}%`}>
          <svg viewBox="0 0 100 100">
            <circle className="ring-bg" cx="50" cy="50" r="42" />
            <circle
              className="ring-fg"
              cx="50"
              cy="50"
              r="42"
              strokeDasharray={`${(pct / 100) * 263.9} 263.9`}
            />
          </svg>
          <span className="ring-label">{pct}%</span>
        </div>
      </section>

      {allDone ? (
        <section className="card celebrate">
          <div className="empty-emoji">🎉</div>
          <h2>{t(lang, 'home.pilotTitle')}</h2>
          <p className="muted">{t(lang, 'home.pilotSub')}</p>
          <div className="row">
            <button className="btn btn-primary" onClick={() => onStartDay(currentDay)}>
              {t(lang, 'home.revision')}
            </button>
            <button className="btn btn-ghost" onClick={onSkills}>
              {t(lang, 'nav.skills')}
            </button>
          </div>
        </section>
      ) : (
        <section className="card today-card">
          <div className="today-main">
            <p className="eyebrow">{t(lang, 'home.todaysStep')}</p>
            <h2>
              {t(lang, 'home.day')} {todays.day} — {todays.title}
            </h2>
            <p className="muted">
              ⏱ {todays.minutes} {t(lang, 'home.min')}
              {stage ? ` · ${stage.name}` : ''}
            </p>
            <button className="btn btn-primary btn-lg" onClick={() => onStartDay(todays.day)}>
              {wasDone ? t(lang, 'home.revision') : doneDays.length > 0 ? t(lang, 'home.continueDay') : t(lang, 'home.startDay')} →
            </button>
          </div>
          <div className="week">
            <p className="eyebrow">{t(lang, 'home.week')}</p>
            <div className="week-strip">
              {weekDays.map((d) => {
                const isDone = doneDays.includes(d)
                const isCurrent = d === currentDay
                return (
                  <button
                    key={d}
                    className={
                      'day-chip' +
                      (isDone ? ' done' : '') +
                      (isCurrent ? ' current' : '')
                    }
                    onClick={() => onStartDay(d)}
                    title={`${t(lang, 'home.day')} ${d}`}
                  >
                    {isDone ? '✓' : d}
                  </button>
                )
              })}
            </div>
            <div className="legend">
              <span><i className="swatch done" /> {t(lang, 'home.done')}</span>
              <span><i className="swatch current" /> {t(lang, 'home.upNext')}</span>
              <span><i className="swatch" /> {t(lang, 'home.upcoming')}</span>
            </div>
          </div>
        </section>
      )}

      <section className="two-col">
        <div className="card">
          <h3>{t(lang, 'home.roadmap')}</h3>
          <ol className="timeline">
            {(course.stages || []).map((s) => {
              const isCurrent = stage && s.id === stage.id
              const passed = stage && s.id < stage.id
              return (
                <li key={s.id} className={isCurrent ? 'current' : passed ? 'passed' : ''}>
                  <span className="tl-dot" style={{ background: s.color || '#6366f1' }} />
                  <div>
                    <strong>
                      {s.name} <span className="muted small">({s.days})</span>
                    </strong>
                    <p className="muted small">{s.summary}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="side-col">
          <div className="card stat-card">
            <p className="eyebrow">{t(lang, 'progress.daysDone')}</p>
            <p className="stat">
              {doneDays.length} <span className="muted">/ {course.totalDays}</span>
            </p>
            <button className="btn btn-ghost" onClick={onProgress}>
              {t(lang, 'home.viewProgress')} →
            </button>
          </div>
          <div className="card stat-card">
            <p className="eyebrow">☀ {t(lang, 'nav.skills')}</p>
            <p className="muted">{t(lang, 'skills.sub')}</p>
            <button className="btn btn-ghost" onClick={onSkills}>
              {t(lang, 'nav.skills')} →
            </button>
          </div>
          <div className="card stat-card">
            <p className="eyebrow">🎯 {t(lang, 'nav.goals')}</p>
            <p className="muted">{t(lang, 'goals.sub')}</p>
            <button className="btn btn-ghost" onClick={onGoals}>
              {t(lang, 'home.switchGoal')} →
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
