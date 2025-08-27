# 🍳 Recipe App - Backend

API para gestionar recetas, usuarios y listas de compras.  
Construida con **Node.js**, **Express** y **MongoDB**.

---

## 🚀 Tecnologías

- [Express](https://expressjs.com/) - Framework para el servidor.
- [Mongoose](https://mongoosejs.com/) - Modelado de datos en MongoDB.
- [JWT](https://jwt.io/) - Autenticación con tokens.
- [bcryptjs](https://www.npmjs.com/package/bcryptjs) - Hashing de contraseñas.
- [dotenv](https://www.npmjs.com/package/dotenv) - Variables de entorno.
- [morgan](https://www.npmjs.com/package/morgan) - Logger de peticiones.

---

## 📂 Estructura de carpetas

```bash
backend/
│── src/
│ ├── controllers/ # Lógica de endpoints
│ ├── models/ # Esquemas de MongoDB (User, Recipe, ShoppingList)
│ ├── routes/ # Definición de rutas de API
│ ├── middleware/ # (Opcional) Autenticación y validaciones
│ ├── app.js # Configuración principal de Express
│── package.json
│── .env.example # Variables de entorno de ejemplo

---

## ⚙️ Configuración

1. Clonar el repositorio:

git clone https://github.com/tuusuario/recipe-app-backend.git
cd recipe-app-backend

2. Instalar dependencias:

npm install 

Crear archivo .env en la raíz:

PORT=4000
MONGO_URI=mongodb://localhost:27017/recipe-app
JWT_SECRET=supersecreto

🛠 Scripts disponibles

npm run dev → Inicia con nodemon (recarga automática).

npm start → Inicia en producción.

npm run lint → Corre eslint.

4. Iniciar el servidor en modo desarrollo:
npm run dev

📜 Licencia

MIT © 2025