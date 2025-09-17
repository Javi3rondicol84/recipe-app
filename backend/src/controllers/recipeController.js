//importamos todos los metodos de recipe service
import * as recipeService from '../services/recipeService.js';

export const getAll = async (req, res) => {
    try {
        const recipes = await recipeService.getAllRecipes();
        //se parsea el objeto recipes a JSON y se envia
        res.json(recipes);
    }
    catch(error) {
        console.error('Error fetching recipes: '+error);
        res.status(500).json( { message: 'Error fetching recipes' });
    }
}