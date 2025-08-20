import React, { useMemo, useState } from 'react';
import './App.css';
import './index.css';
import Header from './components/Header';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetail from './components/RecipeDetail';
import useRecipes from './hooks/useRecipes';

/**
 * Root App composing header, recipe grid, and detail modal.
 * Modern, minimalistic, light theme using specified color palette.
 */
// PUBLIC_INTERFACE
function App() {
  const { recipes, loading, error } = useRecipes();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  /**
   * Filters recipes by name or ingredient based on user query.
   */
  const filtered = useMemo(() => {
    if (!query.trim()) return recipes;
    const q = query.trim().toLowerCase();
    return recipes.filter(r => {
      const inName = r.name.toLowerCase().includes(q);
      const inIngredients = r.ingredients.some(ing =>
        ing.name.toLowerCase().includes(q)
      );
      return inName || inIngredients;
    });
  }, [recipes, query]);

  return (
    <div className="rx-app">
      <Header query={query} onQueryChange={setQuery} />
      <main className="rx-main container">
        {loading && <div className="rx-state">Loading recipes…</div>}
        {error && <div className="rx-state error">Failed to load recipes.</div>}
        {!loading && !error && (
          <>
            <div className="rx-results-meta">
              <span>{filtered.length}</span> {filtered.length === 1 ? 'recipe' : 'recipes'} found
            </div>
            <RecipeGrid recipes={filtered} onSelect={setSelected} />
          </>
        )}
      </main>
      <RecipeDetail recipe={selected} onClose={() => setSelected(null)} />
      <footer className="rx-footer container">
        <span>Recipe Explorer</span>
        <span className="dot" />
        <span>Modern, minimal, tasty.</span>
      </footer>
    </div>
  );
}

export default App;
