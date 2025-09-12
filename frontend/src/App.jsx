import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Layout from './layouts/Layout';
import Home from './pages/Home/Home';
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import RecipeDetails from "./components/RecipeDetails/RecipeDetails";
import Recipes from "./pages/Recipes/Recipes";
import Favorites from "./pages/Favorites/Favorites";
import ShoppingList from "./pages/ShoppingList/ShoppingList";
import NotFound from "./components/NotFound/NotFound";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

function App() {



return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />}> 
            <Route path='/home' element={<Home/>}/>
            <Route path='' element={<Home/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path="/recipe/:id" element={<RecipeDetails />} />
            <Route path="/recipes" element={<Recipes />} />

            {/* rutas protegidas */}
            
            <Route path="/favorites" element={<ProtectedRoute>
              <Favorites />
            </ProtectedRoute>} />

            <Route path="/shopping-list" element={<ProtectedRoute>
              <ShoppingList />
            </ProtectedRoute>} />

            <Route path="*" element={<NotFound />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
