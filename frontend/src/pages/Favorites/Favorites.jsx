import './Favorites.css';
import RecipeCard from '../../components/RecipeCard/RecipeCard';
import { useEffect, useState } from 'react';
import Loader from '../../components/Loader/Loader';

export default function Favorites() {
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);

  // cargar favoritos de localStorage
  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="favorites-page">
      <h1>My Favorites</h1>

      {favorites.length > 0 ? (
        <div className="favorites-grid">
          {favorites.map((recipe) => (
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
