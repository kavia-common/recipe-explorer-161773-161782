import React, { useEffect } from 'react';

/**
 * PUBLIC_INTERFACE
 * Header with brand and search input. Emits onQueryChange for filtering.
 */
export default function Header({ query, onQueryChange }) {
  // Keyboard shortcut: focus search with '/'
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        const el = document.getElementById('rx-search');
        if (el) el.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="rx-header">
      <div className="rx-header-inner container">
        <div className="brand" aria-label="Recipe Explorer">
          <div className="logo" />
          <span>Recipe Explorer</span>
        </div>
        <label className="search" htmlFor="rx-search" aria-label="Search recipes">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M21 21l-4.2-4.2m1.2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <input
            id="rx-search"
            type="text"
            placeholder="Search by name or ingredient…"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
          <span className="kbd">/</span>
        </label>
      </div>
    </header>
  );
}
