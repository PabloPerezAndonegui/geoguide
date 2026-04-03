import { useState } from 'react'
import { getEntryId, getFlagUrl } from '../data/countries.js'

function pickWeighted(entries, weights, staleness, excludeId, mastered) {
  const candidates = entries.filter(e => {
    const id = getEntryId(e)
    return id !== excludeId && !mastered.has(id)
  })
  if (candidates.length === 0) return null

  const effectiveWeights = candidates.map(e => {
    const id = getEntryId(e)
    return (weights[id] ?? 10) + (staleness[id] ?? 0) * 0.8
  })

  const total = effectiveWeights.reduce((a, b) => a + b, 0)
  let rand = Math.random() * total

  for (let i = 0; i < candidates.length; i++) {
    rand -= effectiveWeights[i]
    if (rand <= 0) return getEntryId(candidates[i])
  }

  return getEntryId(candidates[candidates.length - 1])
}

function initGameState(entries) {
  const ids = entries.map(getEntryId)
  const weights = Object.fromEntries(ids.map(id => [id, 10]))
  const staleness = Object.fromEntries(ids.map(id => [id, 0]))
  const consecutive = Object.fromEntries(ids.map(id => [id, 0]))
  const mastered = new Set()
  const firstId = ids[Math.floor(Math.random() * ids.length)]
  const updatedStaleness = Object.fromEntries(
    Object.entries(staleness).map(([k, v]) => [k, k === firstId ? 0 : v + 1])
  )
  return { weights, staleness: updatedStaleness, consecutive, mastered, currentId: firstId }
}

function CardFace({ entry, onYes, onNo }) {
  const [revealed, setRevealed] = useState(false)
  const [imgError, setImgError] = useState(false)

  const flagSrc = getFlagUrl(entry)

  return (
    <div className="card-wrapper">
      <div className="flashcard-card">
        <div className="flag-zone">
          {!imgError ? (
            <img
              className="flag-img"
              src={flagSrc}
              alt={`Flag of ${entry.name}`}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flag-placeholder">{entry.name}</div>
          )}
        </div>
        <div className="answer-text-zone" style={revealed ? undefined : { display: 'none' }}>
          <h2 className="country-name">{entry.name}</h2>
          <p className="capital">{entry.capital}</p>
          {!entry.tag && null}
          {entry.tag === 'territory' && (
            <p className="extra-info">Administered by: {entry.administeredBy}</p>
          )}
          {entry.tag === 'de-facto' && (
            <>
              <p className="extra-info tag-badge-orange">🟠 De facto State</p>
              <p className="extra-info-desc">{entry.description}</p>
            </>
          )}
          {entry.tag === 'disputed' && (
            <>
              <p className="extra-info tag-badge-red">🔴 Disputed Territory</p>
              <p className="extra-info-desc">{entry.description}</p>
            </>
          )}
          {entry.tag === 'conflict' && (
            <>
              <p className="extra-info tag-badge-yellow">🟡 Conflict / Autonomous Region</p>
              <p className="extra-info-desc">{entry.description}</p>
            </>
          )}
        </div>
        <div className="button-zone">
          <div className="verdict-buttons" style={revealed ? undefined : { display: 'none' }}>
            <button className="btn-no" onClick={onNo}>NO</button>
            <button className="btn-yes" onClick={onYes}>YES</button>
          </div>
          <button
            className="show-answer-btn"
            style={revealed ? { display: 'none' } : undefined}
            onClick={() => setRevealed(true)}
          >
            Show Answer
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Flashcard({ entries, regionName, onBack }) {
  const [gameState, setGameState] = useState(() => initGameState(entries))

  const currentEntry = entries.find(e => getEntryId(e) === gameState.currentId)

  const advance = (yes) => {
    setGameState(prev => {
      const newWeights = { ...prev.weights }
      const newConsecutive = { ...prev.consecutive }
      const newMastered = new Set(prev.mastered)
      const id = prev.currentId

      if (yes) {
        newConsecutive[id] = (newConsecutive[id] ?? 0) + 1
        if (newConsecutive[id] >= 2) {
          newMastered.add(id)
        } else {
          newWeights[id] = Math.max(1, newWeights[id] * 0.4)
        }
      } else {
        newConsecutive[id] = 0
        newWeights[id] = Math.min(100, newWeights[id] * 2.5)
      }

      const newStaleness = Object.fromEntries(
        Object.entries(prev.staleness).map(([k, v]) => [k, v + 1])
      )

      const nextId = pickWeighted(entries, newWeights, newStaleness, id, newMastered)

      if (nextId === null) {
        return { ...prev, consecutive: newConsecutive, mastered: newMastered, currentId: null }
      }

      newStaleness[nextId] = 0

      return { weights: newWeights, staleness: newStaleness, consecutive: newConsecutive, mastered: newMastered, currentId: nextId }
    })
  }

  if (gameState.currentId === null) {
    return (
      <div className="flashcard-session">
        <div className="topbar">
          <button className="back-btn" onClick={onBack}>← Back</button>
          <span className="region-label">{regionName}</span>
        </div>
        <div className="session-complete">
          <p className="complete-emoji">🎉</p>
          <h2 className="complete-title">Session complete!</h2>
          <p className="complete-sub">You knew all the flags.</p>
          <button className="back-to-menu-btn" onClick={onBack}>Back to menu</button>
        </div>
      </div>
    )
  }

  return (
    <div className="flashcard-session">
      <div className="topbar">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <span className="region-label">{regionName}</span>
      </div>
      <CardFace
        key={gameState.currentId}
        entry={currentEntry}
        onYes={() => advance(true)}
        onNo={() => advance(false)}
      />
    </div>
  )
}
