//importamos un objeto de ruteo que provee Express
import { Router } from 'express';
import * as recipeController from '../controllers/recipeController.js';

//creamos una instancia del router, con Router se pueden crear pequeñas aplicaciones de ruteo o subrouters para organizar las rutas por entidad
const router = Router();

router.get('/', recipeController.getAll);

//exportamos el router para que la app pueda usarlo
export default router;