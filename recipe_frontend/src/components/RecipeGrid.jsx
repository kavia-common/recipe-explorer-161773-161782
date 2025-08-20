import React from 'react';
import RecipeCard from './RecipeCard';

/**
 * PUBLIC_INTERFACE
 * Renders a responsive grid of RecipeCard components.
 */
export default function RecipeGrid({ recipes, onSelect }) {
  if (!recipes?.length) {
    return <div className="rx-state">No recipes match your search.</div>;
  }
  return (
    <section className="grid" role="list">
      {recipes.map((r) => (
        <RecipeCard key={r.id} recipe={r} onClick={() => onSelect(r)} />
      ))}
    </section>
  );
}
