import { useState } from 'react'

export default function SearchBar({ onSearch, onGeolocate, geoLoading }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-bar__input-wrap">
        <svg className="search-bar__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          className="search-bar__input"
          type="text"
          placeholder="Search city..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          autoComplete="off"
          spellCheck="false"
        />
        {query && (
          <button
            type="button"
            className="search-bar__clear"
            onClick={() => setQuery('')}
            aria-label="Clear"
          >
            ✕
          </button>
        )}
      </div>
      <button type="submit" className="search-bar__btn search-bar__btn--search">
        Search
      </button>
      <button
        type="button"
        className="search-bar__btn search-bar__btn--geo"
        onClick={onGeolocate}
        disabled={geoLoading}
        aria-label="Use my location"
        title="Use my location"
      >
        {geoLoading ? (
          <span className="search-bar__geo-spin">⊙</span>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
            <circle cx="12" cy="12" r="9" strokeDasharray="2 2" />
          </svg>
        )}
      </button>
    </form>
  )
}
