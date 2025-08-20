# Recipe Explorer (Frontend)

A modern, minimalistic React web UI to browse, search, and view recipes with ingredient lists and preparation steps.

## Features
- Browse recipes in a responsive grid
- Search by name or ingredient (client-side filtering)
- View recipe details in a modal with steps and ingredients
- Light theme using palette: primary #30b37b, accent #e67e22, secondary #ffffff
- Keyboard shortcut: press `/` to focus search
- Accessible controls (Enter to open cards, Esc to close modal)

## Getting Started
- `npm start` — run in development
- `npm test` — run tests
- `npm run build` — production build

## Project Structure
- `src/components/` — Header, RecipeGrid, RecipeCard, RecipeDetail
- `src/hooks/useRecipes.js` — recipe data loader (mocked)
- `src/data/recipes.js` — sample dataset
- `src/App.css` — theme and component styles

## Notes
The data source is mocked locally for now. To integrate with a backend API, update `useRecipes.js` to fetch from your service and wire environment variables as needed.
