
//es un framework minimalista para crear apis y aplicaciones webs, sirve para ruteo, middleware, etc pero no tiene un ORM definido ni un metodo de autenticacion o seguridad, entre otros, eso lo elige uno. es una abstraccion de http de node para no tener que hacer todo a mano.
import express from "express";


//importamos la dependencia sequelize (configurada inicialmente en database.js), la cual es un ORM que permite realizar manejar una base de datos utilizando objetos de JS evitando la necesidad de usar querys SQL manualmente
import sequelize from "./config/database.js";

//importamos las rutas/endpoints de la entidad recetas
import recipeRoutes from "./routes/recipeRoutes.js";



//creamos una instancia de la aplicacion express donde manejaremos rutas, cors, configuraciones y middlware como autenticacion, logs etc. pero aun no esta escuchando peticiones hasta que se usa app.listen(puerto, () => {
  //console.log})
const app = express();

//usamos un middlware incluido en express que permite leer los JSON que llegan de un request en su body y los parsea/convierte a un objeto accesible en req.body
app.use(express.json()); //.use es un metodo de que la aplicacion express que permite registrar middlware

//sequelize sincroniza la base de datos revisando todos los modelos existentes, creando las tablas y columnas en base a los modelos que no existan todavia en la database, si se incorpora un nuevo modelo, se sincroniza y crea la correspondiente tabla con sus columnas, restricciones, claves foraneas, etc
sequelize.sync().then(() => {
  console.log("Database synced "); 
});

//incorporamos las rutas de la entidad recetas u otras entidades
app.use("/api/recipes", recipeRoutes);








// import express from "express";
// import dotenv from "dotenv";
// import sequelize from "./config/database.js";
// //import personRoutes from "./routes/personRoutes.js";

// dotenv.config();
// const app = express();

// // Middlewares
// app.use(express.json());

// // Rutas
// //app.use("/api/persons", personRoutes);

// // Sincronizar DB
// sequelize.sync().then(() => {
//   console.log("Database synced ✅");
// });