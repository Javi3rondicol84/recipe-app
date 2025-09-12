import ChocoCake from '../assets/img/chococake.jpg';
import PastaCarbo from '../assets/img/pastacarbo.png';
import Bolognese from '../assets/img/bolognese.webp';
import PastaPrimavera from '../assets/img/pastaprimavera.webp';
import Tiramisu from '../assets/img/tiramisu.avif';

import Pizza from '../assets/img/pizza.jpg';
import Soup from '../assets/img/soup.jpg';
import Bruschetta from '../assets/img/bruschetta.avif';
import Salad from '../assets/img/salad.jpg';
import Lemonade from '../assets/img/lemonade.jpg';
import Mojito from '../assets/img/mojito.webp';

export const recipes = [
  {
    id: 1,
    title: "Pasta Carbonara",
    time: 25,
    image: PastaCarbo,
    servings: 2,
    difficulty: "Medio",
    category: "Pasta",
    description: "Una receta clásica italiana con panceta, huevo y queso pecorino.",
    ingredients: [
      "200g de spaghetti",
      "100g de panceta",
      "2 huevos",
      "50g de queso pecorino",
      "Sal y pimienta al gusto"
    ],
    steps: [
      "Cocinar la pasta al dente.",
      "Saltear la panceta en una sartén.",
      "Batir los huevos con queso y pimienta.",
      "Mezclar la pasta caliente con la panceta y la mezcla de huevo.",
      "Servir con más queso por encima."
    ]
  },
  {
    id: 2,
    title: "Chocolate Cake",
    time: 60,
    image: ChocoCake,
    servings: 6,
    difficulty: "Fácil",
    category: "Desserts",
    description: "Un pastel de chocolate húmedo y esponjoso, ideal para compartir.",
    ingredients: [
      "200g de harina",
      "150g de azúcar",
      "100g de cacao en polvo",
      "2 huevos",
      "100g de manteca",
      "1 taza de leche"
    ],
    steps: [
      "Precalentar el horno a 180°C.",
      "Mezclar los ingredientes secos.",
      "Agregar huevos, leche y manteca derretida.",
      "Verter en un molde enmantecado.",
      "Hornear durante 35-40 minutos."
    ]
  },
  {
    id: 3,
    title: "Spaghetti Bolognese",
    time: 30,
    image: Bolognese,
    servings: 4,
    difficulty: "Fácil",
    category: "Pasta",
    description: "Un plato clásico de pasta con salsa de carne y tomate.",
    ingredients: [
      "300g de spaghetti",
      "250g de carne picada",
      "1 cebolla",
      "2 tomates maduros o salsa de tomate",
      "Aceite de oliva, sal y pimienta"
    ],
    steps: [
      "Cocinar la pasta al dente.",
      "Sofreír la cebolla picada con la carne.",
      "Añadir tomate y dejar reducir.",
      "Mezclar con la pasta y servir caliente."
    ]
  },
  {
    id: 4,
    title: "Tiramisu Dessert",
    time: 50,
    image: Tiramisu,
    servings: 6,
    difficulty: "Medio",
    category: "Desserts",
    description: "Un postre italiano con capas de bizcochos, café y mascarpone.",
    ingredients: [
      "200g de bizcochos de soletilla",
      "250g de queso mascarpone",
      "2 huevos",
      "100ml de café fuerte",
      "Cacao en polvo para espolvorear"
    ],
    steps: [
      "Preparar café fuerte y dejar enfriar.",
      "Batir yemas con mascarpone y claras a punto nieve.",
      "Remojar bizcochos en café y colocar en fuente.",
      "Cubrir con la crema de mascarpone.",
      "Repetir capas y espolvorear cacao por encima."
    ]
  },
  {
    id: 5,
    title: "Pasta Primavera",
    time: 40,
    image: PastaPrimavera,
    servings: 3,
    difficulty: "Fácil",
    category: "Pasta",
    description: "Un plato ligero de pasta con verduras frescas salteadas.",
    ingredients: [
      "250g de pasta corta",
      "1 calabacín",
      "1 zanahoria",
      "1 pimiento rojo",
      "Aceite de oliva, ajo, sal y pimienta"
    ],
    steps: [
      "Cortar las verduras en tiras finas.",
      "Cocinarlas al dente en sartén con aceite y ajo.",
      "Cocer la pasta y mezclar con las verduras.",
      "Servir caliente con queso rallado."
    ]
  },
  {
    id: 6,
    title: "Fettuccine Alfredo",
    time: 35,
    image: PastaCarbo,
    servings: 2,
    difficulty: "Fácil",
    category: "Pasta",
    description: "Una receta cremosa con manteca y queso parmesano.",
    ingredients: [
      "200g de fettuccine",
      "100ml de crema de leche",
      "50g de manteca",
      "50g de queso parmesano",
      "Sal y pimienta al gusto"
    ],
    steps: [
      "Cocer la pasta al dente.",
      "Derretir la manteca y mezclar con crema.",
      "Agregar el queso parmesano y remover.",
      "Mezclar con la pasta y servir con más queso."
    ]
  },
  {
    id: 7,
    title: "Brownie",
    time: 45,
    image: ChocoCake,
    servings: 6,
    difficulty: "Fácil",
    category: "Desserts",
    description: "Brownies húmedos y densos, con intenso sabor a chocolate.",
    ingredients: [
      "200g de chocolate negro",
      "100g de manteca",
      "150g de azúcar",
      "2 huevos",
      "100g de harina"
    ],
    steps: [
      "Fundir chocolate y manteca.",
      "Agregar azúcar y mezclar bien.",
      "Añadir huevos y batir.",
      "Incorporar harina hasta integrar.",
      "Hornear 25 minutos a 180°C."
    ]
  },

  // --- Nuevas recetas ---
  {
    id: 8,
    title: "Margherita Pizza",
    time: 30,
    image: Pizza,
    servings: 4,
    difficulty: "Fácil",
    category: "Main Dishes",
    description: "Clásica pizza italiana con salsa de tomate, mozzarella y albahaca fresca.",
    ingredients: [
      "500g de masa para pizza",
      "200g de mozzarella",
      "100g de salsa de tomate",
      "Hojas de albahaca fresca"
    ],
    steps: [
      "Extender la masa de pizza.",
      "Cubrir con salsa de tomate y mozzarella.",
      "Hornear a 220°C durante 15 minutos.",
      "Agregar albahaca fresca antes de servir."
    ]
  },
  {
    id: 9,
    title: "Tomato Soup",
    time: 20,
    image: Soup,
    servings: 3,
    difficulty: "Fácil",
    category: "Main Dishes",
    description: "Una sopa ligera y nutritiva hecha con tomates frescos y especias.",
    ingredients: [
      "4 tomates grandes",
      "1 cebolla",
      "2 dientes de ajo",
      "Aceite de oliva, sal y pimienta"
    ],
    steps: [
      "Saltear la cebolla y ajo en aceite.",
      "Agregar los tomates picados y cocinar.",
      "Licuar la mezcla hasta obtener una crema.",
      "Servir caliente con pan tostado."
    ]
  },
  {
    id: 10,
    title: "Bruschetta",
    time: 10,
    image: Bruschetta,
    servings: 4,
    difficulty: "Fácil",
    category: "Appetizers",
    description: "Entrante italiano con pan tostado, tomate fresco, ajo y albahaca.",
    ingredients: [
      "4 rebanadas de pan",
      "2 tomates maduros",
      "1 diente de ajo",
      "Aceite de oliva y albahaca fresca"
    ],
    steps: [
      "Tostar las rebanadas de pan.",
      "Frotar ajo sobre el pan caliente.",
      "Cubrir con tomate picado y albahaca.",
      "Rociar con aceite de oliva."
    ]
  },
  {
    id: 11,
    title: "Greek Salad",
    time: 15,
    image: Salad,
    servings: 2,
    difficulty: "Fácil",
    category: "Appetizers",
    description: "Ensalada fresca con pepino, tomate, aceitunas y queso feta.",
    ingredients: [
      "1 pepino",
      "2 tomates",
      "100g de queso feta",
      "Aceitunas negras",
      "Aceite de oliva y orégano"
    ],
    steps: [
      "Cortar el pepino y los tomates en trozos.",
      "Mezclar con aceitunas y queso feta.",
      "Aliñar con aceite de oliva y orégano.",
      "Servir fría."
    ]
  },
  {
    id: 12,
    title: "Lemonade",
    time: 5,
    image: Lemonade,
    servings: 2,
    difficulty: "Fácil",
    category: "Drinks",
    description: "Refrescante bebida de verano con jugo de limón y azúcar.",
    ingredients: [
      "3 limones",
      "1 litro de agua",
      "4 cucharadas de azúcar",
      "Hojas de menta (opcional)"
    ],
    steps: [
      "Exprimir los limones.",
      "Mezclar el jugo con agua y azúcar.",
      "Refrigerar antes de servir.",
      "Añadir menta si se desea."
    ]
  },
  {
    id: 13,
    title: "Mojito",
    time: 10,
    image: Mojito,
    servings: 1,
    difficulty: "Fácil",
    category: "Drinks",
    description: "Cóctel clásico cubano con ron, lima, azúcar y menta.",
    ingredients: [
      "50ml de ron blanco",
      "1 lima",
      "2 cucharaditas de azúcar",
      "Hojas de menta fresca",
      "Agua con gas"
    ],
    steps: [
      "Macerar la lima con el azúcar.",
      "Añadir las hojas de menta y ron.",
      "Completar con agua con gas y hielo.",
      "Servir en vaso alto."
    ]
  }
];
