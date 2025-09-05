import { recipes } from "../../data/recipes";
import { useParams } from "react-router-dom";

export default function RecipeDetails() {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === Number(id));

  if (!recipe) return <p>Recipe not found</p>;

  return (
    <div className="recipe-details">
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

      <button className="recipe-button">Guardar Receta</button>
    </div>
  );
}
