import './RecipeCard.css';
import { useNavigate } from 'react-router-dom';

export default function RecipeCard({ image, title, time, id }) {
  const navigate = useNavigate();

  return (
    <div className="recipe-card">
      <img src={image} alt={title} className="recipe-image" />
      <h3 className="recipe-title">{title}</h3>
      <p className="recipe-time">{time} mins</p>
      <button className="recipe-button" onClick={() => navigate(`/recipe/${id}`)}>
        View Recipe
      </button>
    </div>
  );
}