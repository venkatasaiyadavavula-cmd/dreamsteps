import { useState } from 'react'
import { useStore, actions } from '../store.js'
import { t, LANGS, EXTRA_LANGS } from '../i18n.js'
import { goals, hasAnyCourse } from '../content.js'

const AGES = ['school', 'youth', 'adults']
const TIMES = [5, 10, 15, 30]

export default function Onboarding() {
  const { profile } = useStore()
  const [step, setStep] = useState(0)
  const [goalQuery, setGoalQuery] = useState('')
  const [exploreMode, setExploreMode] = useState(false)

  const lang = profile.lang

  const next = () => setStep((s) => s + 1)
  const back = () => setStep((s) => Math.max(0, s - 1))

  const filteredGoals = goals.filter((g) => {
    const q = goalQuery.trim().toLowerCase()
    if (!q) return true
    const names = Object.values(g.names || {}).join(' ').toLowerCase()
    const blurbs = Object.values(g.blurbs || {}).join(' ').toLowerCase()
    return names.includes(q) || blurbs.includes(q) || g.id.includes(q)
  })

  function pickGoal(id) {
    actions.setProfile({ goalId: id })
    next()
  }

  const totalSteps = 4

  if (step === 0) {
    return (
      <div className="onboard">
        <div className="onboard-hero">
          <div className="onboard-logo">👣</div>
          <h1>DreamSteps</h1>
          <p className="tagline">{t(lang, 'brand.tagline')}</p>
          <p className="onboard-sub">{t(lang, 'onboard.welcomeSub')}</p>
          <button className="btn btn-primary btn-lg" onClick={next}>
            {t(lang, 'onboard.start')}
          </button>
        </div>
      </div>
    )
  }

  const stepIndex = step // 1..4

  return (
    <div className="onboard">
      <div className="onboard-card">
        <div className="step-dots">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <span key={i} className={i + 1 === stepIndex ? 'dot active' : 'dot'} />
          ))}
        </div>
        <p className="step-label">
          {t(lang, 'onboard.step')} {stepIndex} / {totalSteps}
        </p>

        {stepIndex === 1 && (
          <section>
            <h2>{t(lang, 'step.language')}</h2>
            <p className="muted">{t(lang, 'step.languageSub')}</p>
            <div className="chip-row">
              {LANGS.map((code) => (
                <button
                  key={code}
                  className={profile.lang === code ? 'chip chip-lg active' : 'chip chip-lg'}
                  onClick={() => actions.setProfile({ lang: code })}
                >
                  {t(code, `lang.${code}`)}
                </button>
              ))}
            </div>
            <div className="chip-row subtle">
              {EXTRA_LANGS.map((l) => (
                <span key={l.code} className="chip chip-sm disabled" title={t(lang, 'lang.soon')}>
                  {l.name} · {t(lang, 'lang.soon')}
                </span>
              ))}
            </div>
          </section>
        )}

        {stepIndex === 2 && (
          <section>
            <h2>{t(lang, 'step.age')}</h2>
            <div className="option-grid">
              {AGES.map((age) => (
                <button
                  key={age}
                  className={profile.ageGroup === age ? 'option-card active' : 'option-card'}
                  onClick={() => actions.setProfile({ ageGroup: age })}
                >
                  <span className="option-emoji">
                    {age === 'school' ? '🎒' : age === 'youth' ? '🎓' : '💼'}
                  </span>
                  <strong>{t(lang, `age.${age}`)}</strong>
                  <span className="muted">{t(lang, `age.${age}Desc`)}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {stepIndex === 3 && (
          <section>
            <h2>{t(lang, 'step.goal')}</h2>
            <p className="muted">{t(lang, 'step.goalSub')}</p>

            {!exploreMode ? (
              <>
                <div className="featured-goals">
                  {goals
                    .filter((g) => hasAnyCourse(g.id))
                    .map((g) => (
                      <button
                        key={g.id}
                        className="goal-pill"
                        onClick={() => pickGoal(g.id)}
                      >
                        <span>{g.emoji}</span> {g.names[lang] || g.names.en}
                      </button>
                    ))}
                </div>
                <button className="btn btn-ghost" onClick={() => setExploreMode(true)}>
                  {t(lang, 'goal.notSure')} →
                </button>
              </>
            ) : (
              <>
                <input
                  className="search"
                  type="search"
                  placeholder={t(lang, 'goal.search')}
                  value={goalQuery}
                  onChange={(e) => setGoalQuery(e.target.value)}
                  autoFocus
                />
                <div className="goal-grid">
                  {filteredGoals.map((g) => {
                    const ready = hasAnyCourse(g.id)
                    return (
                      <button
                        key={g.id}
                        className="goal-card"
                        onClick={() => (ready ? pickGoal(g.id) : null)}
                        data-ready={ready}
                      >
                        <span className="goal-emoji">{g.emoji}</span>
                        <strong>{g.names[lang] || g.names.en}</strong>
                        <span className="muted">{(g.blurbs && (g.blurbs[lang] || g.blurbs.en)) || ''}</span>
                        {!ready && (
                          <span className="badge-soon">{t(lang, 'goal.comingSoon')}</span>
                        )}
                      </button>
                    )
                  })}
                  {filteredGoals.length === 0 && (
                    <p className="muted">—</p>
                  )}
                </div>
                <button className="btn btn-ghost" onClick={() => setExploreMode(false)}>
                  ← {t(lang, 'common.back')}
                </button>
              </>
            )}
          </section>
        )}

        {stepIndex === 4 && (
          <section>
            <h2>{t(lang, 'step.time')}</h2>
            <p className="muted">{t(lang, 'step.timeSub')}</p>
            <div className="chip-row">
              {TIMES.map((m) => (
                <button
                  key={m}
                  className={profile.dailyMinutes === m ? 'chip chip-lg active' : 'chip chip-lg'}
                  onClick={() => actions.setProfile({ dailyMinutes: m })}
                >
                  {m} {t(lang, 'time.label')}
                  {m === 15 && <span className="chip-tag">{t(lang, 'time.recommend')}</span>}
                </button>
              ))}
            </div>
          </section>
        )}

        <div className="onboard-actions">
          {stepIndex > 1 && (
            <button className="btn btn-ghost" onClick={back}>
              ← {t(lang, 'common.back')}
            </button>
          )}
          <div className="spacer" />
          {stepIndex < totalSteps ? (
            <button
              className="btn btn-primary"
              disabled={
                (stepIndex === 2 && !profile.ageGroup) ||
                (stepIndex === 3 && !profile.goalId)
              }
              onClick={next}
            >
              {t(lang, 'common.next')} →
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={() => actions.setProfile({ onboarded: true })}
            >
              {t(lang, 'step.finish')} →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
