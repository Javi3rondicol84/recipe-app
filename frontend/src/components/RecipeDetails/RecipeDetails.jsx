import { recipes } from "../../data/recipes";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import './RecipeDetails.css';

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate(); 
  const recipe = recipes.find(r => r.id === Number(id));

  const [isFavorite, setIsFavorite] = useState(false);

  // Al montar el componente, verificamos si ya está en favoritos
  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      const favorites = JSON.parse(stored);
      const exists = favorites.some(fav => fav.id === recipe.id);
      setIsFavorite(exists);
    }
  }, [recipe.id]);

  if (!recipe) return <p>Recipe not found</p>;

  const handleFavorite = () => {
    const stored = localStorage.getItem("favorites");
    let favorites = stored ? JSON.parse(stored) : [];

    if (isFavorite) {
      // quitar de favoritos
      favorites = favorites.filter(fav => fav.id !== recipe.id);
    } else {
      // agregar a favoritos
      favorites.push(recipe);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="recipe-details">
      <button 
        className="back-button" 
        onClick={() => navigate(-1)}
      >
        ← Volver
      </button>

      <h1>{recipe.title}</h1>
      <img src={recipe.image} alt={recipe.title} />

      {/* Bloque con info resumida */}
      <div className="recipe-info">
        <div>
          <span>⏱️</span>
          <p><strong>Tiempo:</strong> {recipe.time} mins</p>
        </div>
        <div>
          <span>🍽️</span>
          <p><strong>Porciones:</strong> {recipe.servings}</p>
        </div>
        <div>
          <span>⭐</span>
          <p><strong>Dificultad:</strong> {recipe.difficulty}</p>
        </div>
        <div>
          <span>📂</span>
          <p><strong>Categoría:</strong> {recipe.category}</p>
        </div>
      </div>

      <p className="recipe-description">{recipe.description}</p>

      <h2>Ingredientes</h2>
      <ul>
        {recipe.ingredients.map((ing, index) => (
          <li key={index}>{ing}</li>
        ))}
      </ul>

      <h2>Pasos</h2>
      <ol>
        {recipe.steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      <div className="recipe-actions">
        <button 
          className="recipe-button" 
          onClick={handleFavorite}
        >
          {isFavorite ? "💖 Guardado en Favoritos" : "🤍 Guardar en Favoritos"}
        </button>
      </div>
    </div>
  );
}
