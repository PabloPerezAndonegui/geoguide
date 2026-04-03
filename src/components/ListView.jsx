import { useState } from 'react'
import { getEntryId, getFlagUrl } from '../data/countries.js'

function EntryRow({ entry }) {
  const [imgError, setImgError] = useState(false)

  return (
    <li className="lv-entry">
      <div className="lv-flag-cell">
        {!imgError ? (
          <img
            className="lv-flag"
            src={getFlagUrl(entry)}
            alt={entry.name}
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="lv-flag-err">{entry.name.slice(0, 2)}</div>
        )}
      </div>
      <div className="lv-info">
        <span className="lv-name">{entry.name}</span>
        <span className="lv-capital">{entry.capital}</span>
        {entry.tag === 'territory' && (
          <span className="lv-extra">Administered by: {entry.administeredBy}</span>
        )}
        {entry.tag === 'de-facto' && (
          <>
            <span className="lv-tag tag-badge-orange">🟠 De facto State</span>
            <span className="lv-desc">{entry.description}</span>
          </>
        )}
        {entry.tag === 'disputed' && (
          <>
            <span className="lv-tag tag-badge-red">🔴 Disputed Territory</span>
            <span className="lv-desc">{entry.description}</span>
          </>
        )}
        {entry.tag === 'conflict' && (
          <>
            <span className="lv-tag tag-badge-yellow">🟡 Conflict / Autonomous Region</span>
            <span className="lv-desc">{entry.description}</span>
          </>
        )}
      </div>
    </li>
  )
}

export default function ListView({ entries, regionName, onBack }) {
  return (
    <div className="list-view">
      <div className="lv-topbar">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <span className="lv-header-label">{regionName}</span>
        <span className="lv-total">{entries.length} entries</span>
      </div>
      <div className="lv-content">
        <ul className="lv-entries">
          {entries.map(entry => (
            <EntryRow key={getEntryId(entry)} entry={entry} />
          ))}
        </ul>
      </div>
    </div>
  )
}
