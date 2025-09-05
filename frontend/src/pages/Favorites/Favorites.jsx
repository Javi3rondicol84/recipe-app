import './Favorites.css';
import { recipes } from '../../data/recipes';
import RecipeCard from '../../components/RecipeCard/RecipeCard';

export default function Favorites() {
  // Por ahora simulamos que el usuario tiene 2 recetas favoritas
  const favoriteRecipes = recipes.slice(0, 2);

  return (
    <div className="favorites-page">
      <h1>My Favorites</h1>

      {favoriteRecipes.length > 0 ? (
        <div className="favorites-grid">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              id={recipe.id}
              title={recipe.title}
              time={recipe.time}
              image={recipe.image}
            />
          ))}
        </div>
      ) : (
        <p className="empty-message">No favorites yet. Go add some recipes!</p>
      )}
    </div>
  );
}
