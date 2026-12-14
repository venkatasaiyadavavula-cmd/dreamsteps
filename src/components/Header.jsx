import { useStore, actions } from '../store.js'
import { t, LANGS, EXTRA_LANGS } from '../i18n.js'
import { getGoal } from '../content.js'

export default function Header({ current, onNavigate, greet }) {
  const { profile } = useStore()

  function changeLang(e) {
    actions.setProfile({ lang: e.target.value })
  }

  const goal = getGoal(profile.goalId)

  return (
    <header className="header">
      <div className="header-inner">
        <button className="brand" onClick={() => onNavigate('home')} aria-label="DreamSteps home">
          <span className="brand-mark">👣</span>
          <span className="brand-name">DreamSteps</span>
        </button>

        <nav className="nav">
          <button
            className={current === 'home' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => onNavigate('home')}
          >
            {t(profile.lang, 'nav.home')}
          </button>
          <button
            className={current === 'progress' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => onNavigate('progress')}
          >
            {t(profile.lang, 'nav.progress')}
          </button>
          <button
            className={current === 'skills' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => onNavigate('skills')}
          >
            {t(profile.lang, 'nav.skills')}
          </button>
          <button
            className={current === 'games' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => onNavigate('games')}
          >
            {t(profile.lang, 'nav.games')}
          </button>
          <button
            className={current === 'goals' ? 'nav-btn active' : 'nav-btn'}
            onClick={() => onNavigate('goals')}
          >
            {t(profile.lang, 'nav.goals')}
          </button>
        </nav>

        <div className="header-right">
          {greet && (
            <span className="greet">
              {greet}
              {goal ? ` · ${goal.names[profile.lang] || goal.names.en}` : ''}
            </span>
          )}
          <select
            className="lang-select"
            value={profile.lang}
            onChange={changeLang}
            aria-label="Language"
          >
            {LANGS.map((code) => (
              <option key={code} value={code}>
                {t(profile.lang, `lang.${code}`)}
              </option>
            ))}
            {EXTRA_LANGS.map((l) => (
              <option key={l.code} value={profile.lang} disabled>
                {l.name} — {t(profile.lang, 'lang.soon')}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  )
}
