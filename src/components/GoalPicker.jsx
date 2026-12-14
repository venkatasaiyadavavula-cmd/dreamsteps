import { useState } from 'react'
import { t } from '../i18n.js'
import { useStore, actions } from '../store.js'
import { goals, hasAnyCourse, getGoal } from '../content.js'

export default function GoalPicker({ onBack }) {
  const { profile, interests } = useStore()
  const lang = profile.lang
  const [query, setQuery] = useState('')

  const filtered = goals.filter((g) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    const names = Object.values(g.names || {}).join(' ').toLowerCase()
    return names.includes(q) || g.id.includes(q)
  })

  function selectGoal(g) {
    if (!hasAnyCourse(g.id)) {
      actions.addInterest(g.id)
      return
    }
    actions.setProfile({ goalId: g.id })
    onBack()
  }

  const current = getGoal(profile.goalId)

  return (
    <div className="container">
      <div className="page-head">
        <button className="btn btn-ghost small" onClick={onBack}>
          ← {t(lang, 'common.back')}
        </button>
        <h1>🎯 {t(lang, 'goals.title')}</h1>
        <p className="muted">{t(lang, 'goals.sub')}</p>
      </div>

      <input
        className="search"
        type="search"
        placeholder={t(lang, 'goal.search')}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="goal-grid">
        {filtered.map((g) => {
          const ready = hasAnyCourse(g.id)
          const isCurrent = current && current.id === g.id
          const interested = interests.includes(g.id)
          return (
            <button
              key={g.id}
              className="goal-card"
              data-ready={ready}
              onClick={() => selectGoal(g)}
            >
              <span className="goal-emoji">{g.emoji}</span>
              <strong>
                {g.names[lang] || g.names.en}
                {isCurrent && (
                  <span className="badge-current"> {t(lang, 'goals.current')}</span>
                )}
              </strong>
              <span className="muted">
                {(g.blurbs && (g.blurbs[lang] || g.blurbs.en)) || ''}
              </span>
              {!ready && (
                <span className="badge-soon">
                  {interested ? t(lang, 'goal.interestedDone') : t(lang, 'goal.comingSoon')}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
