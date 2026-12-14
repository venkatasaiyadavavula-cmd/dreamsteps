import { useState, useMemo } from 'react'
import { t } from '../i18n.js'

function Quiz({ questions, lang, onScore }) {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  const q = questions[idx]
  const isRight = picked != null && picked === q.answer

  function choose(i) {
    if (picked != null) return
    setPicked(i)
    if (i === q.answer) setCorrectCount((c) => c + 1)
  }

  function nextQ() {
    if (idx + 1 >= questions.length) {
      const finalCorrect = correctCount
      const pct = Math.round((finalCorrect / questions.length) * 100)
      setFinished(true)
      onScore(pct)
    } else {
      setIdx(idx + 1)
      setPicked(null)
    }
  }

  function restart() {
    setIdx(0)
    setPicked(null)
    setCorrectCount(0)
    setFinished(false)
    onScore(0)
  }

  if (finished) {
    const pct = Math.round((correctCount / questions.length) * 100)
    return (
      <div className="quiz-result">
        <div className="quiz-score-big">{pct}%</div>
        <p>
          {pct === 100
            ? t(lang, 'quiz.perfect')
            : pct >= 60
              ? t(lang, 'quiz.good')
              : t(lang, 'quiz.keep')}
        </p>
        <button className="btn btn-ghost" onClick={restart}>
          {t(lang, 'lesson.retake')}
        </button>
      </div>
    )
  }

  return (
    <div className="quiz">
      <p className="eyebrow">
        {t(lang, 'quiz.of')} {idx + 1} / {questions.length}
      </p>
      <h4 className="quiz-q">{q.q}</h4>
      <div className="quiz-options">
        {q.options.map((opt, i) => {
          let cls = 'quiz-option'
          if (picked != null) {
            if (i === q.answer) cls += ' right'
            else if (i === picked) cls += ' wrong'
            else cls += ' dim'
          }
          return (
            <button key={i} className={cls} onClick={() => choose(i)}>
              <span className="letter">{String.fromCharCode(65 + i)}</span>
              {opt}
            </button>
          )
        })}
      </div>
      {picked != null && (
        <div className={isRight ? 'quiz-feedback right' : 'quiz-feedback wrong'}>
          <strong>{isRight ? t(lang, 'quiz.correct') : t(lang, 'quiz.wrong')}</strong>
          {q.why && (
            <p>
              <em>{t(lang, 'quiz.why')}</em> {q.why}
            </p>
          )}
          <button className="btn btn-primary" onClick={nextQ}>
            {idx + 1 >= questions.length
              ? t(lang, 'quiz.seeResult')
              : t(lang, 'lesson.next')} →
          </button>
        </div>
      )}
    </div>
  )
}

export default function Lesson({ course, dayNumber, done, onFinish, onExit, onGoNext }) {
  const day = course.days.find((d) => d.day === dayNumber)
  const lang = course.language

  const steps = useMemo(() => {
    if (!day) return []
    const list = ['welcome', 'habit', 'thought']
    if (day.movement) list.push('movement')
    list.push('lesson', 'activity', 'quiz', 'closing')
    return list
  }, [day])

  const [stepIdx, setStepIdx] = useState(0)
  const [lastScore, setLastScore] = useState(null)
  const [completed, setCompleted] = useState(false)

  if (!day) {
    return (
      <div className="container">
        <section className="card">
          <p className="muted">—</p>
          <button className="btn btn-ghost" onClick={onExit}>
            ← {t(lang, 'lesson.exit')}
          </button>
        </section>
      </div>
    )
  }

  const step = steps[stepIdx]
  const isLast = stepIdx === steps.length - 1

  function finish() {
    setCompleted(true)
    onFinish(lastScore ?? 0)
  }

  if (completed) {
    return (
      <div className="container narrow">
        <section className="card celebrate">
          <div className="burst">✅</div>
          <h2>{t(lang, 'lesson.complete')}</h2>
          <p className="muted">{t(lang, 'lesson.completeSub')}</p>
          {lastScore != null && (
            <p className="score-pill">
              {t(lang, 'lesson.score')}: {lastScore}%
            </p>
          )}
          <div className="row">
            <button className="btn btn-primary" onClick={onExit}>
              {t(lang, 'lesson.backHome')}
            </button>
            {!isLast && course.days.some((d) => d.day === dayNumber + 1) && (
              <button className="btn btn-ghost" onClick={onGoNext}>
                {t(lang, 'home.upNext')} →
              </button>
            )}
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="container narrow lesson-screen">
      <div className="lesson-top">
        <button className="btn btn-ghost small" onClick={onExit}>
          ✕ {t(lang, 'lesson.exit')}
        </button>
        <div className="lesson-progress">
          <div
            className="lesson-progress-fill"
            style={{ width: `${((stepIdx + 1) / steps.length) * 100}%` }}
          />
        </div>
        <span className="muted small">
          {t(lang, 'home.day')} {day.day} · {stepIdx + 1}/{steps.length}
        </span>
      </div>

      <section className="card lesson-card">
        <p className="eyebrow">{day.title}</p>

        {step === 'welcome' && (
          <div>
            <h2>🌅 {t(lang, 'lesson.begin')}</h2>
            <p className="lead">{day.welcome}</p>
          </div>
        )}

        {step === 'habit' && (
          <div>
            <h2>🌱 {t(lang, 'lesson.habit')}</h2>
            <p className="lead">{day.habit.text}</p>
            <p className="muted small">⏱ {day.habit.minutes} {t(lang, 'home.min')}</p>
          </div>
        )}

        {step === 'thought' && (
          <div>
            <h2>💡 {t(lang, 'lesson.thought')}</h2>
            <blockquote className="thought">“{day.thought}”</blockquote>
          </div>
        )}

        {step === 'movement' && (
          <div>
            <h2>🏃 {t(lang, 'lesson.movement')}</h2>
            <p className="lead">{day.movement}</p>
          </div>
        )}

        {step === 'lesson' && (
          <div>
            <h2>📖 {t(lang, 'lesson.lesson')}</h2>
            {day.lesson.intro && <p className="lead">{day.lesson.intro}</p>}
            <ul className="points">
              {day.lesson.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        )}

        {step === 'activity' && (
          <div>
            <h2>✍️ {t(lang, 'lesson.activity')}</h2>
            <p className="lead">{day.activity}</p>
          </div>
        )}

        {step === 'quiz' && (
          <div>
            <h2>🎮 {t(lang, 'lesson.quiz')}</h2>
            <Quiz
              questions={day.quiz}
              lang={lang}
              onScore={(pct) => setLastScore(pct)}
            />
          </div>
        )}

        {step === 'closing' && (
          <div>
            <h2>🌟 {t(lang, 'lesson.closing')}</h2>
            <p className="lead">{day.closing}</p>
          </div>
        )}

        <div className="lesson-actions">
          {stepIdx > 0 && (
            <button
              className="btn btn-ghost"
              onClick={() => setStepIdx((i) => i - 1)}
            >
              ← {t(lang, 'common.back')}
            </button>
          )}
          <div className="spacer" />
          {step === 'quiz' ? (
            <button className="btn btn-primary" onClick={finish} disabled={lastScore == null}>
              {t(lang, 'lesson.complete')} ✓
            </button>
          ) : isLast ? (
            <button className="btn btn-primary" onClick={finish}>
              {t(lang, 'lesson.complete')} ✓
            </button>
          ) : (
            <button
              className="btn btn-primary"
              onClick={() => setStepIdx((i) => i + 1)}
            >
              {t(lang, 'lesson.next')} →
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
