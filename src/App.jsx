import { useState } from 'react'
import HomeScreen from './components/HomeScreen.jsx'
import RegionPage from './components/RegionPage.jsx'
import Flashcard from './components/Flashcard.jsx'
import ListView from './components/ListView.jsx'
import { getEntriesForLevel, worldEntriesForLevel, territoriesOnlyEntries, territoriesAndDisputedEntries } from './data/countries.js'

export default function App() {
  const [view, setView] = useState('home')
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [level, setLevel] = useState(null)
  const [sessionId, setSessionId] = useState(0)

  const handleSelectRegion = (region) => {
    setSelectedRegion(region)
    setView('region')
  }

  const handleStart = (selectedLevel, mode) => {
    setLevel(selectedLevel)
    if (mode === 'list') {
      setView('list')
    } else {
      setSessionId(n => n + 1)
      setView('flashcard')
    }
  }

  const getEntries = () => {
    if (!selectedRegion || !level) return []
    if (selectedRegion.isWorld) return worldEntriesForLevel(level)
    if (selectedRegion.isTerritoriesSpecial) {
      if (level === 'territories_only') return territoriesOnlyEntries()
      if (level === 'territories_disputed') return territoriesAndDisputedEntries()
      return []
    }
    return getEntriesForLevel(selectedRegion, level)
  }

  return (
    <>
      {view === 'home' && (
        <HomeScreen onSelectRegion={handleSelectRegion} />
      )}

      {view === 'region' && (
        <RegionPage
          region={selectedRegion}
          onStart={handleStart}
          onBack={() => setView('home')}
        />
      )}

      {view === 'flashcard' && (
        <Flashcard
          key={sessionId}
          entries={getEntries()}
          regionName={selectedRegion?.name}
          onBack={() => setView('region')}
        />
      )}

      {view === 'list' && (
        <ListView
          entries={getEntries()}
          regionName={selectedRegion?.name}
          onBack={() => setView('region')}
        />
      )}
    </>
  )
}
