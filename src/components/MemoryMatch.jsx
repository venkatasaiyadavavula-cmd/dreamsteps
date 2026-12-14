import { useState, useMemo } from 'react'
import { t } from '../i18n.js'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function MemoryMatch({ pairs, lang, bestMoves, onFinish }) {
  const [seed, setSeed] = useState(0)

  const deck = useMemo(() => {
    const cards = []
    pairs.forEach((p, i) => {
      cards.push({ id: `${i}-a`, pairId: i, text: p.a })
      cards.push({ id: `${i}-b`, pairId: i, text: p.b })
    })
    return shuffle(cards)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pairs, seed])

  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [won, setWon] = useState(false)
  const [lock, setLock] = useState(false)

  function flip(card) {
    if (lock || won || flipped.length >= 2) return
    if (flipped.includes(card.id)) return
    if (matched.includes(card.pairId)) return

    const next = [...flipped, card.id]
    setFlipped(next)
    if (next.length < 2) return

    setMoves((m) => m + 1)
    const [c1, c2] = next.map((id) => deck.find((c) => c.id === id))
    if (c1.pairId === c2.pairId) {
      const nm = [...matched, c1.pairId]
      setMatched(nm)
      setFlipped([])
      if (nm.length === pairs.length) {
        setWon(true)
        onFinish(moves + 1)
      }
    } else {
      setLock(true)
      window.setTimeout(() => {
        setFlipped([])
        setLock(false)
      }, 750)
    }
  }

  function restart() {
    setSeed((s) => s + 1)
    setFlipped([])
    setMatched([])
    setMoves(0)
    setWon(false)
    setLock(false)
  }

  return (
    <div className="memory-wrap">
      <div className="game-meta" style={{ marginBottom: 12 }}>
        <span className="game-pill">
          {t(lang, 'game.moves')}: {moves}
        </span>
        <span className="game-pill">
          {t(lang, 'game.best')}: {bestMoves != null ? bestMoves : '—'}
        </span>
        <span className="game-pill">
          {matched.length}/{pairs.length} ✓
        </span>
      </div>

      {!won && <p className="muted small">{t(lang, 'game.flipTwo')}</p>}

      <div className="memory-grid">
        {deck.map((card) => {
          const isMatched = matched.includes(card.pairId)
          const isFlipped = flipped.includes(card.id) || isMatched
          return (
            <button
              key={card.id}
              className={'mem-card' + (isFlipped ? ' open' : '') + (isMatched ? ' done' : '')}
              onClick={() => flip(card)}
              aria-label={isFlipped ? card.text : 'card'}
            >
              <span className="mem-inner">{isFlipped ? card.text : '?'}</span>
            </button>
          )
        })}
      </div>

      {won && (
        <div className="game-center celebrate">
          <div className="burst">🧠</div>
          <h2>{t(lang, 'game.perfect')}</h2>
          <p className="muted">
            {moves} {t(lang, 'game.moves').toLowerCase()}
            {bestMoves != null && moves <= bestMoves ? ' ★' : ''}
          </p>
          <button className="btn btn-primary" onClick={restart}>
            {t(lang, 'game.playAgain')}
          </button>
        </div>
      )}
    </div>
  )
}
