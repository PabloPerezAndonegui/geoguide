import { useEffect, useRef } from 'react'

const OPTIONS = [
  { value: 'countries',             label: 'Official Countries' },
  { value: 'countries+territories', label: 'Official Countries + Territories' },
  { value: 'all',                   label: 'Official Countries + Territories + Disputed Regions' },
]

const SHORT_LABELS = {
  'countries':             'Countries',
  'countries+territories': 'Countries + Terr.',
  'all':                   'All',
}

export default function ModeDropdown({ mode, open, onToggle, onClose, onSelect, onOpenList }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open, onClose])

  return (
    <div className="mode-dropdown" ref={ref}>
      <button className="mode-dropdown-btn" onClick={onToggle}>
        {SHORT_LABELS[mode]} <span className="dropdown-arrow">{open ? '▴' : '▾'}</span>
      </button>

      {open && (
        <div className="mode-dropdown-menu">
          {OPTIONS.map(opt => (
            <div key={opt.value} className={`mode-dropdown-row${opt.value === mode ? ' is-active' : ''}`}>
              <button
                className="mode-dropdown-option"
                onClick={() => { onSelect(opt.value); onClose() }}
              >
                <span className="mode-check">{opt.value === mode ? '✓' : ''}</span>
                <span className="mode-option-label">{opt.label}</span>
              </button>
              <button
                className="mode-info-btn"
                onClick={() => { onOpenList(opt.value); onClose() }}
                title="View full list"
              >
                ☰
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
