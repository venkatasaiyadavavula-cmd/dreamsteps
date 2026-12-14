import { t } from '../i18n.js'
import { useStore, actions } from '../store.js'
import { listSkills } from '../content.js'

export default function Skills({ onBack }) {
  const { profile, skills } = useStore()
  const lang = profile.lang
  const all = listSkills(lang)

  return (
    <div className="container">
      <div className="page-head">
        <button className="btn btn-ghost small" onClick={onBack}>
          ← {t(lang, 'common.back')}
        </button>
        <h1>☀️ {t(lang, 'skills.title')}</h1>
        <p className="muted">{t(lang, 'skills.sub')}</p>
      </div>

      {all.length === 0 && <p className="muted">{t(lang, 'skills.none')}</p>}

      <div className="skill-list">
        {all.map((skill) => {
          const state = skills[skill.id] || { done: [] }
          const doneCount = state.done.length
          const total = skill.sundays.length
          const complete = doneCount === total
          return (
            <section key={skill.id} className="card skill-card">
              <div className="skill-head">
                <div>
                  <h3>
                    {skill.emoji || '🛠'} {skill.names[lang] || skill.names.en}
                  </h3>
                  <p className="muted small">
                    {total} {t(lang, 'skills.sundays')} · {doneCount}/{total} {t(lang, 'skills.done')}
                  </p>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-bar-fill"
                    style={{ width: `${(doneCount / total) * 100}%` }}
                  />
                </div>
              </div>

              {complete && <p className="skill-celebrate">{t(lang, 'skills.allDone')}</p>}

              <ol className="sunday-list">
                {skill.sundays.map((s, i) => {
                  const n = i + 1
                  const done = state.done.includes(n)
                  return (
                    <li key={n} className={done ? 'done' : ''}>
                      <div className="sunday-body">
                        <strong>
                          {t(lang, 'skills.sundays')} {n}: {s.title}
                        </strong>
                        <p className="muted small">
                          <b>{t(lang, 'skills.activity')}:</b> {s.activity}
                        </p>
                        {s.tip && (
                          <p className="muted small">
                            <b>{t(lang, 'skills.tip')}:</b> {s.tip}
                          </p>
                        )}
                      </div>
                      <button
                        className={done ? 'btn btn-done' : 'btn btn-ghost small'}
                        onClick={() => actions.toggleSkillSunday(skill.id, n)}
                      >
                        {done ? `✓ ${t(lang, 'skills.done')}` : t(lang, 'skills.markDone')}
                      </button>
                    </li>
                  )
                })}
              </ol>
            </section>
          )
        })}
      </div>
    </div>
  )
}
