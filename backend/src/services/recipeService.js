import Recipe from '../models/Recipe.js';

//usamos arrow functions asignadas a constantes porque en el backend se usan controllers, services, helpers, etc. en React se usa function() porque se usan componentes 
export const getAllRecipes = async () => {
    //aqui NO se usa try catch porque en services solo se maneja la logica, en el controller si se usa porque controlamos req, res y manejamos la respuesta al cliente HTTP.
    return await Recipe.findAll();
}