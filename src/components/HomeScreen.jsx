import { ALL_REGIONS, territoriesAndDisputedEntries, worldEntriesForLevel } from '../data/countries.js'

const SILHOUETTES = {
  'Europe':             'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Europe_outline_map.png/800px-Europe_outline_map.png',
  'North America':      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/North_America_outline_map.png/800px-North_America_outline_map.png',
  'South America':      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/South_America_outline_map.png/800px-South_America_outline_map.png',
  'Africa':             'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Africa_outline_map.png/800px-Africa_outline_map.png',
  'Asia':               'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Asia_outline_map.png/800px-Asia_outline_map.png',
  'Australia & Oceania':'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Oceania_outline_map.png/800px-Oceania_outline_map.png',
}

const WORLD_REGION = { name: 'World', isWorld: true }
const OTHER_TERRITORIES_REGION = { name: 'Other Territories', isTerritoriesSpecial: true }
const SOVEREIGN_COUNT = ALL_REGIONS.reduce((sum, r) => sum + r.sovereign.length, 0)
const TOTAL_COUNT = worldEntriesForLevel('disputed').length
const OTHER_TERRITORIES_COUNT = territoriesAndDisputedEntries().length

export default function HomeScreen({ onSelectRegion }) {
  return (
    <div className="home">
      <header className="home-header">
        <h1 className="home-title">GeoGuide</h1>
        <p className="home-subtitle">Test your geography knowledge</p>
      </header>

      <div className="home-stats-box">
        <div className="home-stat">
          <span className="home-stat-value">🔵 {SOVEREIGN_COUNT}</span>
          <span className="home-stat-label">sovereign countries</span>
        </div>
        <div className="home-stats-divider" />
        <div className="home-stat">
          <span className="home-stat-value">🌐 {TOTAL_COUNT}</span>
          <span className="home-stat-label">total entries</span>
        </div>
      </div>

      <div className="region-grid">
        {ALL_REGIONS.map(region => (
          <button
            key={region.name}
            className="region-card"
            style={SILHOUETTES[region.name] ? { '--silhouette-url': `url(${SILHOUETTES[region.name]})` } : undefined}
            onClick={() => onSelectRegion(region)}
          >
            <span className="region-name">{region.name}</span>
            <span className="region-count">{region.sovereign.length}</span>
          </button>
        ))}

        <button className="region-card other-territories-card" onClick={() => onSelectRegion(OTHER_TERRITORIES_REGION)}>
          <span className="region-name">Other Territories</span>
          <span className="region-count">{OTHER_TERRITORIES_COUNT}</span>
        </button>

        <button className="region-card world-card" onClick={() => onSelectRegion(WORLD_REGION)}>
          <span className="world-emoji">🌍</span>
          <span className="region-name world-name">World</span>
          <span className="region-count">{SOVEREIGN_COUNT}</span>
        </button>
      </div>
    </div>
  )
}
