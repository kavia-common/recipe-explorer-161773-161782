import React from 'react';

/**
 * PUBLIC_INTERFACE
 * Displays a recipe summary card with cover, name, and meta info.
 */
export default function RecipeCard({ recipe, onClick }) {
  const { name, cover, time, servings, difficulty } = recipe;
  return (
    <article className="card" role="listitem" tabIndex={0} onClick={onClick} onKeyDown={(e)=>{ if(e.key==='Enter') onClick(); }}>
      <div className="cover">
        <img src={cover} alt={`${name} cover`} loading="lazy" />
        <div className="badge" aria-label={`${time} minutes`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 6v6l4 2" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="2"/>
          </svg>
          <span>{time} min</span>
        </div>
      </div>
      <div className="body">
        <h3 className="title">{name}</h3>
        <div className="meta">
          <span aria-label="Servings">{servings} servings</span>
          <span className="dot" />
          <span aria-label="Difficulty">{difficulty}</span>
        </div>
      </div>
    </article>
  );
}
