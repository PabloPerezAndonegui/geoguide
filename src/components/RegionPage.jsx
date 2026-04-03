import { useState } from 'react'
import { countForLevel, worldEntriesForLevel, territoriesOnlyEntries, territoriesAndDisputedEntries } from '../data/countries.js'

const LEVELS = [
  {
    id: 'sovereign',
    emoji: '🔵',
    label: 'Official Countries',
    desc: 'Only sovereign nations',
  },
  {
    id: 'territories',
    emoji: '🟡',
    label: 'Official Countries + Territories',
    desc: 'Adds overseas/dependent territories',
  },
  {
    id: 'disputed',
    emoji: '🔴',
    label: 'Official Countries + Territories + Disputed & Special',
    desc: 'Adds all disputed, de facto states, conflict regions',
  },
]

const TERRITORIES_LEVELS = [
  {
    id: 'territories_only',
    emoji: '🟡',
    label: 'Territories only',
    desc: 'All overseas/dependent territories across all continents',
  },
  {
    id: 'territories_disputed',
    emoji: '🔴',
    label: 'Territories + Disputed & Special',
    desc: 'Territories plus all disputed, de facto and conflict regions',
  },
]

export default function RegionPage({ region, onStart, onBack }) {
  const [step, setStep] = useState('main')
  const [pendingMode, setPendingMode] = useState(null)
  const [selectedLevel, setSelectedLevel] = useState(null)

  const activeLevels = region.isTerritoriesSpecial ? TERRITORIES_LEVELS : LEVELS

  const getCount = (levelId) => {
    if (region.isWorld) return worldEntriesForLevel(levelId).length
    if (region.isTerritoriesSpecial) {
      if (levelId === 'territories_only') return territoriesOnlyEntries().length
      if (levelId === 'territories_disputed') return territoriesAndDisputedEntries().length
    }
    return countForLevel(region, levelId)
  }

  const openLevel = (mode) => {
    setPendingMode(mode)
    setSelectedLevel(null)
    setStep('level')
  }

  const goBackToMain = () => {
    setStep('main')
    setSelectedLevel(null)
    setPendingMode(null)
  }

  if (step === 'level') {
    return (
      <div className="region-page">
        <div className="topbar">
          <button className="back-btn" onClick={goBackToMain}>← Back</button>
        </div>
        <h1 className="region-page-title">{region.name}</h1>
        <div className="level-grid">
          {activeLevels.map(lv => (
            <button
              key={lv.id}
              className={`level-card${selectedLevel === lv.id ? ' level-card--selected' : ''}`}
              onClick={() => setSelectedLevel(lv.id)}
            >
              <div className="level-header">
                <span className="level-emoji">{lv.emoji}</span>
                <span className="level-label">{lv.label}</span>
              </div>
              <span className="level-count">{getCount(lv.id)} entries</span>
            </button>
          ))}
        </div>
        <button
          className="start-btn"
          disabled={!selectedLevel}
          onClick={() => selectedLevel && onStart(selectedLevel, pendingMode)}
        >
          {pendingMode === 'list' ? 'View List →' : 'Start Flashcards →'}
        </button>
      </div>
    )
  }

  return (
    <div className="region-page">
      <div className="topbar">
        <button className="back-btn" onClick={onBack}>← Back</button>
      </div>
      <h1 className="region-page-title">{region.name}</h1>
      <div className="mode-grid">
        <button className="mode-card" onClick={() => openLevel('flashcards')}>
          <span className="mode-name">Flashcards</span>
        </button>
        <button className="mode-card" onClick={() => openLevel('list')}>
          <span className="mode-name">List</span>
        </button>
      </div>
    </div>
  )
}
