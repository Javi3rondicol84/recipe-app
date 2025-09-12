import './Recipes.css';
import { recipes } from '../../data/recipes';
import RecipeCard from '../../components/RecipeCard/RecipeCard';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Loader from '../../components/Loader/Loader';

export default function Recipes() {
  const location = useLocation();
  const navigate = useNavigate();

  // Loader
  const [loading, setLoading] = useState(true);

  // Leer parámetros de URL
  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get("search")?.toLowerCase() || "";
  const categoryParam = queryParams.get("category") || "";
  const difficultyParam = queryParams.get("difficulty") || "";
  const timeParam = queryParams.get("time") || "";

  // Estados controlados para filtros
  const [category, setCategory] = useState(categoryParam);
  const [difficulty, setDifficulty] = useState(difficultyParam);
  const [time, setTime] = useState(timeParam);

  // Simular carga de recetas
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Actualizar URL al cambiar filtros
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (category) params.set("category", category);
    if (difficulty) params.set("difficulty", difficulty);
    if (time) params.set("time", time);

    navigate(`/recipes?${params.toString()}`, { replace: true });
  }, [category, difficulty, time]); // eslint-disable-line react-hooks/exhaustive-deps

  // Filtrar recetas
  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm);
    const matchesCategory = category ? recipe.category === category : true;
    const matchesDifficulty = difficulty ? recipe.difficulty === difficulty : true;
    const matchesTime = time ? recipe.time <= Number(time) : true;
    return matchesSearch && matchesCategory && matchesDifficulty && matchesTime;
  });

  if (loading) return <Loader />;

  return (
    <div className="recipes-page">
      {/* Sidebar de filtros */}
      <aside className="filters">
        <h2>Filters</h2>
        <div className="filter-group">
          <label htmlFor="category">Category</label>
          <select 
            id="category" 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All</option>
            <option value="Desserts">Desserts</option>
            <option value="Main Dishes">Main Dishes</option>
            <option value="Appetizers">Appetizers</option>
            <option value="Drinks">Drinks</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="difficulty">Difficulty</label>
          <select 
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="">All</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="time">Max Time (mins)</label>
          <input 
            type="number" 
            id="time" 
            min="0" 
            placeholder="e.g. 30" 
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </aside>

      {/* Grid de recetas */}
      <main className="recipes-content">
        <h1>
          {searchTerm 
            ? `Results for "${searchTerm}"` 
            : category || difficulty || time 
              ? "Filtered Recipes" 
              : "All Recipes"}
        </h1>

        {filteredRecipes.length > 0 ? (
          <div className="recipes-grid">
            {filteredRecipes.map((recipe) => (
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
          <p>No recipes found</p>
        )}
      </main>
    </div>
  );
}
