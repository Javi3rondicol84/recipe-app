import app from './app.js';

//dependencia que sirve para utilizar variables de entorno proveidas por el .env, que pueden cambiar segun el entorno (test, produccion, etc)
import dotenv from "dotenv";

//carga el contenido del .env dentro de variables process.env para guardar datos sensibles como las credenciales de acceso a una base de datos
dotenv.config();

const PORT = process.env.PORT || 4000; //process es una variable global de node, .env es un objeto que almacena todas las variables de entorno cargadas por dotenv desde el .env file


//listen es un metodo de la aplicacion de express para levantar un servidor y ponerlo a escuchar en un puerto, el callback es solo para indicar que el server esta funcionando y arrancó
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})







// import app from "./app.js";
// import dotenv from "dotenv";

// dotenv.config();

// const PORT = process.env.PORT || 4000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });

