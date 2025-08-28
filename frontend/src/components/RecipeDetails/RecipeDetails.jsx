import { useParams } from 'react-router-dom';
import { recipes } from '../../data/recipes';

export default function RecipeDetails() {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === Number(id));

  if (!recipe) return <p>Recipe not found</p>;

  return (
    <div className="recipe-details">
      <h1>{recipe.title}</h1>
      <img src={recipe.image} alt={recipe.title} />
      <p>Time: {recipe.time} mins</p>
      {/* Ingredientes y pasos aquí */}
    </div>
  );
}
