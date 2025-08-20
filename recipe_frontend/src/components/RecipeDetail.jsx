import React, { useEffect } from 'react';

/**
 * PUBLIC_INTERFACE
 * Modal panel showing full recipe details: cover, metadata, ingredients, and steps.
 */
export default function RecipeDetail({ recipe, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    if (recipe) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [recipe, onClose]);

  if (!recipe) return null;

  const { name, cover, time, servings, difficulty, ingredients, steps } = recipe;

  return (
    <div className={`modal show`} aria-modal="true" role="dialog" aria-label="Recipe details" onClick={onClose}>
      <div className="panel" onClick={(e)=>e.stopPropagation()}>
        <div className="panel-header">
          <div className="panel-title">
            <span className="accent" />
            <div>
              <div style={{fontWeight:700}}>{name}</div>
              <div style={{color:'var(--muted)', fontSize:13}}>
                {time} min • {servings} servings • {difficulty}
              </div>
            </div>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close details">Close ✕</button>
        </div>
        <div className="panel-body">
          <div className="detail-media">
            <img src={cover} alt={`${name} dish`} />
            <div className="detail-badges">
              <span className="pill">⏱ {time} min</span>
              <span className="pill">🍽 {servings} servings</span>
              <span className="pill">🎯 {difficulty}</span>
            </div>
          </div>
          <div className="detail-content">
            <div className="section">
              <h4>Ingredients</h4>
              <div className="ingredients">
                {ingredients.map((ing, idx) => (
                  <div className="ingredient" key={idx}>
                    <span>{ing.name}</span>
                    <span style={{color:'var(--muted)'}}>{ing.amount}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="section">
              <h4>Steps</h4>
              <div className="steps">
                {steps.map((s, i) => (
                  <div className="step" key={i}>
                    <div className="num">{i+1}</div>
                    <div>{s}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
