import { useEffect, useState } from 'react';
import sample from '../data/recipes';

/**
 * PUBLIC_INTERFACE
 * Hook to load recipes. Currently serves local sample data; can be replaced with API.
 * Returns: { recipes, loading, error }
 */
export default function useRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    let mounted = true;
    // Simulate async load
    const timer = setTimeout(() => {
      try {
        if (mounted) {
          setRecipes(sample);
          setLoading(false);
        }
      } catch (e) {
        setError(e);
        setLoading(false);
      }
    }, 250);
    return () => { mounted = false; clearTimeout(timer); };
  }, []);

  return { recipes, loading, error };
}
