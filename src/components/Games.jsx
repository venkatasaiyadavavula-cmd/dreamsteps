import { useState, useMemo } from 'react'
import { t } from '../i18n.js'
import { useStore, actions } from '../store.js'
import MemoryMatch from './MemoryMatch.jsx'

const TOTAL_LEVELS = 5

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/* ---------------- Knowledge Ladder ---------------- */

function LadderGame({ course, doneDays, lang, courseKey, best, onExitToGames }) {
  const pool = useMemo(() => {
    if (!course) return []
    return course.days
      .filter((d) => doneDays.includes(d.day))
      .flatMap((d) => d.quiz.map((q) => ({ ...q, fromDay: d.day })))
  }, [course, doneDays])

  const [phase, setPhase] = useState('idle') // idle | playing | win | lose
  const [questions, setQuestions] = useState([])
  const [gi, setGi] = useState(0)
  const [lives, setLives] = useState(3)
  const [picked, setPicked] = useState(null)
  const [reached, setReached] = useState(0)

  const perLevel = questions.length ? Math.ceil(questions.length / TOTAL_LEVELS) : 1
  const level = questions.length
    ? Math.min(TOTAL_LEVELS, Math.floor(gi / perLevel) + 1)
    : 1
  const isLast = questions.length > 0 && gi >= questions.length - 1
  const enoughQuestions = pool.length >= 5

  function start() {
    setQuestions(shuffle(pool).slice(0, 10))
    setGi(0)
    setLives(3)
    setPicked(null)
    setReached(1)
    setPhase('playing')
  }

  function choose(i) {
    if (picked != null || phase !== 'playing') return
    setPicked(i)
    const q = questions[gi]
    const right = i === q.answer
    if (right) {
      const newReached = Math.max(reached, level)
      setReached(newReached)
      if (courseKey) actions.recordLadder(courseKey, newReached)
    } else {
      const remaining = lives - 1
      setLives(remaining)
      if (remaining <= 0) {
        if (courseKey) actions.recordLadder(courseKey, reached)
        window.setTimeout(() => setPhase('lose'), 700)
      }
    }
  }

  function next() {
    if (isLast) {
      setReached(TOTAL_LEVELS)
      if (courseKey) actions.recordLadder(courseKey, TOTAL_LEVELS)
      setPhase('win')
      return
    }
    setGi(gi + 1)
    setPicked(null)
  }

  return (
    <section className="card game-card">
      <div className="game-head">
        <div>
          <h2>🪜 {t(lang, 'game.ladder')}</h2>
          <p className="muted">{t(lang, 'game.ladderDesc')}</p>
        </div>
        <div className="game-meta">
          <span className="game-pill">
            {t(lang, 'game.best')}: {best || '—'}
          </span>
          {phase === 'playing' && (
            <span className="game-pill">
              {t(lang, 'game.level')} {level}/{TOTAL_LEVELS}
            </span>
          )}
          {phase === 'playing' && (
            <span className="game-pill hearts">
              {'❤️'.repeat(Math.max(0, lives))}
              {'🖤'.repeat(Math.max(0, 3 - lives))}
            </span>
          )}
        </div>
      </div>

      <div className="ladder" aria-hidden="true">
        {Array.from({ length: TOTAL_LEVELS }).map((_, i) => {
          const lvl = TOTAL_LEVELS - i
          const active =
            (phase === 'playing' && lvl === level) || phase === 'win'
          const passed =
            (phase === 'playing' && lvl < level) ||
            phase === 'win' ||
            (phase === 'lose' && lvl <= reached)
          return (
            <div
              key={lvl}
              className={'rung' + (active ? ' active' : '') + (passed ? ' passed' : '')}
            >
              <span className="rung-star">{passed || active ? '⭐' : '🔒'}</span>
              <span className="rung-label">
                {t(lang, 'game.level')} {lvl}
              </span>
            </div>
          )
        })}
      </div>

      {phase === 'idle' && (
        <div className="game-center">
          {!enoughQuestions ? (
            <p className="muted">🪜 {t(lang, 'game.needQuestions')}</p>
          ) : (
            <p className="muted">
              {pool.length} {t(lang, 'lesson.quiz').toLowerCase()} ✓
            </p>
          )}
          <button
            className="btn btn-primary btn-lg"
            onClick={start}
            disabled={!enoughQuestions}
          >
            {enoughQuestions ? t(lang, 'game.start') : t(lang, 'game.locked')}
          </button>
        </div>
      )}

      {phase === 'playing' && questions[gi] && (
        <div className="game-question">
          <p className="eyebrow">
            {t(lang, 'game.level')} {level} · {t(lang, 'quiz.of')} {gi + 1}/
            {questions.length}
          </p>
          <h3 className="quiz-q">{questions[gi].q}</h3>
          <div className="quiz-options">
            {questions[gi].options.map((opt, i) => {
              let cls = 'quiz-option'
              if (picked != null) {
                if (i === questions[gi].answer) cls += ' right'
                else if (i === picked) cls += ' wrong'
                else cls += ' dim'
              }
              return (
                <button
                  key={i}
                  className={cls}
                  onClick={() => choose(i)}
                  disabled={picked != null}
                >
                  <span className="letter">{String.fromCharCode(65 + i)}</span>
                  {opt}
                </button>
              )
            })}
          </div>
          {picked != null && (
            <div
              className={
                picked === questions[gi].answer
                  ? 'quiz-feedback right'
                  : 'quiz-feedback wrong'
              }
            >
              <strong>
                {picked === questions[gi].answer
                  ? t(lang, 'quiz.correct')
                  : t(lang, 'quiz.wrong')}
              </strong>
              {questions[gi].why && (
                <p className="muted small">{questions[gi].why}</p>
              )}
              <button className="btn btn-primary" onClick={next}>
                {isLast ? t(lang, 'quiz.seeResult') : t(lang, 'lesson.next')} →
              </button>
            </div>
          )}
        </div>
      )}

      {phase === 'win' && (
        <div className="game-center celebrate">
          <div className="burst">🏆</div>
          <h2>{t(lang, 'game.win')}</h2>
          <p className="muted">{t(lang, 'game.winSub')}</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={start}>
              {t(lang, 'game.playAgain')}
            </button>
            <button className="btn btn-ghost" onClick={onExitToGames}>
              {t(lang, 'game.change')}
            </button>
          </div>
        </div>
      )}
      {phase === 'lose' && (
        <div className="game-center">
          <div className="empty-emoji">💪</div>
          <h2>{t(lang, 'game.lose')}</h2>
          <p className="muted">{t(lang, 'game.loseSub')}</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={start}>
              {t(lang, 'game.playAgain')}
            </button>
            <button className="btn btn-ghost" onClick={onExitToGames}>
              {t(lang, 'game.change')}
            </button>
          </div>
        </div>
      )}

      {phase === 'idle' && (
        <div className="row" style={{ justifyContent: 'center' }}>
          <button className="btn btn-ghost small" onClick={onExitToGames}>
            ← {t(lang, 'game.change')}
          </button>
        </div>
      )}
    </section>
  )
}

/* ---------------- Games hub ---------------- */

export default function Games({ course, doneDays, onBack }) {
  const lang = course ? course.language : 'en'
  const courseKey = course ? `${course.goal}/${course.ageGroup}/${course.language}` : null
  const { games } = useStore()
  const ladderBest =
    courseKey && games.ladder && games.ladder[courseKey]
      ? games.ladder[courseKey]
      : 0
  const memoryBest =
    courseKey && games.memory && games.memory[courseKey] != null
      ? games.memory[courseKey]
      : null

  const [selected, setSelected] = useState(null) // null | 'ladder' | 'memory'

  const quizPool = useMemo(() => {
    if (!course) return []
    return course.days
      .filter((d) => doneDays.includes(d.day))
      .flatMap((d) => d.quiz.map((q) => ({ ...q, fromDay: d.day })))
  }, [course, doneDays])

  const pairs = useMemo(() => {
    if (!course) return []
    if (course.memoryPairs && course.memoryPairs.length >= 4) {
      return course.memoryPairs.slice(0, 6)
    }
    // Fallback: derive pairs from completed quizzes (question → correct answer)
    const seen = new Set()
    const out = []
    for (const q of quizPool) {
      const a = q.q
      const b = q.options[q.answer]
      const key = `${a}|${b}`
      if (seen.has(key)) continue
      seen.add(key)
      out.push({ a, b })
      if (out.length >= 6) break
    }
    return out
  }, [course, quizPool])

  return (
    <div className="container">
      <div className="page-head">
        <button className="btn btn-ghost small" onClick={onBack}>
          ← {t(lang, 'common.back')}
        </button>
        <h1>🎮 {t(lang, 'game.title')}</h1>
        <p className="muted">{t(lang, 'game.sub')}</p>
      </div>

      {selected === 'ladder' && (
        <LadderGame
          course={course}
          doneDays={doneDays}
          lang={lang}
          courseKey={courseKey}
          best={ladderBest}
          onExitToGames={() => setSelected(null)}
        />
      )}

      {selected === 'memory' && (
        <section className="card game-card">
          <div className="game-head">
            <div>
              <h2>🃏 {t(lang, 'game.memory')}</h2>
              <p className="muted">{t(lang, 'game.memoryDesc')}</p>
            </div>
          </div>
          {pairs.length >= 4 ? (
            <MemoryMatch
              key={courseKey}
              pairs={pairs}
              lang={lang}
              bestMoves={memoryBest}
              onFinish={(moves) => actions.recordMemory(courseKey, moves)}
            />
          ) : (
            <div className="game-center">
              <p className="muted">{t(lang, 'game.noPairs')}</p>
            </div>
          )}
          <div className="row" style={{ justifyContent: 'center' }}>
            <button className="btn btn-ghost small" onClick={() => setSelected(null)}>
              ← {t(lang, 'game.change')}
            </button>
          </div>
        </section>
      )}

      {selected === null && (
        <>
          <p className="eyebrow">{t(lang, 'game.choose')}</p>
          <div className="game-chooser">
            <button className="game-tile" onClick={() => setSelected('ladder')}>
              <span className="game-tile-emoji">🪜</span>
              <strong>{t(lang, 'game.ladder')}</strong>
              <span className="muted small">{t(lang, 'game.ladderDesc')}</span>
              <span className="game-pill">
                {t(lang, 'game.best')}: {ladderBest || '—'}
              </span>
            </button>
            <button
              className="game-tile"
              onClick={() => setSelected('memory')}
              disabled={pairs.length < 4}
            >
              <span className="game-tile-emoji">🃏</span>
              <strong>{t(lang, 'game.memory')}</strong>
              <span className="muted small">
                {pairs.length >= 4 ? t(lang, 'game.memoryDesc') : t(lang, 'game.noPairs')}
              </span>
              <span className="game-pill">
                {t(lang, 'game.best')}: {memoryBest != null ? memoryBest : '—'}
              </span>
            </button>
          </div>
        </>
      )}
    </div>
  )
}
