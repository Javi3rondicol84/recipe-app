import './Home.css';
import RecipeCard from '../../components/RecipeCard/RecipeCard';
import { recipes } from '../../data/recipes';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Loader from '../../components/Loader/Loader';
import { categories } from '../../data/categories';

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Simula carga de recetas destacadas
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // 1 segundo de "carga"
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      navigate(`/recipes?search=${encodeURIComponent(search)}`);
    } else {
      navigate(`/recipes`);
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/recipes?category=${encodeURIComponent(category)}`);
  };

  if (loading) return <Loader />;

  return (
    <div className="home">
      {/* Sección de bienvenida */}
      <section className="hero">
        <h1>Welcome to MyRecipe</h1>
        <p>Discover, save, and cook your favorite recipes!</p>
      </section>

      {/* Buscador */}
      <section className="search-section">
        <form onSubmit={handleSearch} className="search-form">
          <input 
            type="text" 
            placeholder="Search recipes..." 
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="search-button">Search</button>
        </form>
      </section>

      {/* Recetas destacadas */}
      <section className="featured-recipes">
        <h2>Featured Recipes</h2>
        <div className="recipes-grid">
          {recipes.map((recipe, index) => (
            <RecipeCard 
              key={index}
              title={recipe.title}
              time={recipe.time} 
              image={recipe.image} 
              id={recipe.id}
            />
          ))}
        </div>
      </section>

    {/* Categorías */}
    <section className="categories">
      <h2>Categories</h2>
      <div className="categories-grid">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`category-card ${cat.slug}`}
            onClick={() => handleCategoryClick(cat.name)}
          >
            <span className="category-icon">{cat.icon}</span>
            <p>{cat.name}</p>
          </div>
        ))}
      </div>
    </section>

    </div>
  );
}
