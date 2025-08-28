import './Home.css';
import RecipeCard from '../../components/RecipeCard/RecipeCard';
import { recipes } from '../../data/recipes';

export default function Home() {
  return (
    <div className="home">
      {/* Sección de bienvenida */}
      <section className="hero">
        <h1>Welcome to MyRecipe</h1>
        <p>Discover, save, and cook your favorite recipes!</p>
      </section>

      {/* Buscador */}
      <section className="search-section">
        <input 
          type="text" 
          placeholder="Search recipes..." 
          className="search-input"
        />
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
          <div className="category-card">Desserts</div>
          <div className="category-card">Main Dishes</div>
          <div className="category-card">Appetizers</div>
          <div className="category-card">Drinks</div>
        </div>
      </section>
    </div>
  );
}
