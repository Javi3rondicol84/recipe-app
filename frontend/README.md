🍳 MyRecipe Frontend

Aplicación web (MVP) para explorar y gestionar recetas de cocina.
Construida con React + Vite y pensada para conectarse a un backend futuro (Express + MongoDB).

👉 Actualmente funciona como demo frontend, consumiendo datos locales (mock).

🌐 **Deploy:** [recipe-app-drab-six.vercel.app](https://recipe-app-drab-six.vercel.app)


---

## 🚀 Tecnologías
- [React](https://react.dev/) (con Vite)
- [React Router](https://reactrouter.com/) (navegación entre páginas)
- Fetch API / Axios (llamadas a la API)

---

## 📂 Estructura de carpetas

src/
├── api/           # Llamadas a la API centralizadas
├── components/    # Componentes reutilizables
├── pages/         # Páginas principales (rutas)
├── context/       # Contextos globales (Auth, etc.)
├── styles/        # Estilos globales (Tailwind, CSS base)
├── App.jsx        # Definición de rutas
└── main.jsx       # Punto de entrada

⚙️ Instalación y uso

1. Clonar el repositorio:

git clone https://github.com/tuusuario/myrecipe-frontend.git
cd myrecipe-frontend

2. Instalar dependencias:

npm install

3. Configurar variables de entorno:
Crear un archivo .env en la raíz del proyecto con:

VITE_API_URL=http://localhost:4000/api

4.Iniciar en desarrollo:

npm run dev

5. Build para producción:

npm run build
npm run preview

📌 Scripts disponibles

npm run dev → Inicia el servidor de desarrollo.

npm run build → Genera el build optimizado.

npm run preview → Sirve el build generado.

📖 Funcionalidades

Registro e inicio de sesión de usuarios.

Listado de recetas.

Detalle de recetas con ingredientes.

Creación y edición de recetas.

Generación de lista de compras.

Gestión de usuario autenticado con JWT.

📜 Licencia

Este proyecto está bajo la licencia MIT.

