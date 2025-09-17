import { Sequelize } from "sequelize";
//importamos y seteamos en process las variables de entorno para inicializar la instancia de conexion
import dotenv from "dotenv";
dotenv.config();

//importamos sequelize, creamos una instancia de conexion con la base de datos y la configuramos usando las variables de entorno 
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
        logging: false // Desactiva logs de SQL en consola
    }
);

export default sequelize;






// import { Sequelize } from "sequelize";
// import dotenv from "dotenv";

// dotenv.config();

// const sequelize = new Sequelize(
//   process.env.DB_NAME,
//   process.env.DB_USER,
//   process.env.DB_PASS,
//   {
//     host: process.env.DB_HOST,
//     dialect: process.env.DB_DIALECT,
//     logging: false,
//   }
// );

// export default sequelize;
