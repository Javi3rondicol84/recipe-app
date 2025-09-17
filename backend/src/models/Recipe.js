
//importamos un objeto que sequelize provee para setear tipos de datos de atributos
import { DataTypes } from "sequelize";
//importamos la instancia de conexion de la bd
import sequelize from '../config/database.js';

//definimos el objeto/entidad Recipe, el cual el ORM sequelize mapeara a una tabla con sus atributos y claves foraneas y restricciones 
const Recipe = sequelize.define(
    "Recipe", //Nombre modelo - (luego se puede usar en sequelize.models.Recipe)
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true
            },
            title: {
                type: DataTypes.STRING,
                allowNull: false,
                field: 'title' //field permite darle un nombre personalizado a un atributo
            },
            time: {
                type: DataTypes.INTEGER,
            },
            image: {
                type: DataTypes.STRING,
            },
            servings: {
                type: DataTypes.INTEGER,
            },
            difficulty: {
                type: DataTypes.STRING,
            },
            categoryId: { //tabla categorias
                type: DataTypes.STRING 
            }
            //ingredients y steps son otras tablas

        },
        {
            underscored: true, //convertir camelCase a snake_case como en las bd (Recipe a recipe)
            tableName: 'recipe', //tableName permite darle un nombre personalizado a un atributo,
            timestamps: false //eliminamos los atributos createdAt y updatedAt que se crean por default
        }
    
);

export default Recipe;