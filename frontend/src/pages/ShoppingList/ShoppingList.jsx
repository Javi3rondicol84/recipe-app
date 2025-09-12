import { useEffect, useState } from 'react';
import './ShoppingList.css';
import Loader from '../../components/Loader/Loader';

export default function ShoppingList() {
  const [loading, setLoading] = useState(true);

  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');

  // Al iniciar, leo localStorage
  useEffect(() => {
    const storedItems = localStorage.getItem("shoppingList");
    if (storedItems) {
      setItems(JSON.parse(storedItems));
      setLoading(false);
    } else {
      // Si no hay nada en localStorage, simulo carga inicial
      const timer = setTimeout(() => {
        const initialItems = [
          { id: 1, name: 'Tomatoes', checked: false },
          { id: 2, name: 'Flour', checked: true },
          { id: 3, name: 'Milk', checked: false },
        ];
        setItems(initialItems);
        setLoading(false);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  // Guardar en localStorage cuando items cambien
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("shoppingList", JSON.stringify(items));
    }
  }, [items, loading]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    setItems([
      ...items,
      { id: Date.now(), name: newItem.trim(), checked: false },
    ]);
    setNewItem('');
  };

  const toggleCheck = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  if (loading) return <Loader />;

  return (
    <div className="shopping-page">
      <h1>Shopping List</h1>

      {/* Form para agregar item */}
      <form onSubmit={handleAdd} className="shopping-form">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add new item..."
        />
        <button type="submit">Add</button>
      </form>

      {/* Lista */}
      {items.length > 0 ? (
        <ul className="shopping-list">
          {items.map((item) => (
            <li key={item.id} className={item.checked ? 'checked' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleCheck(item.id)}
                />
                {item.name}
              </label>
              <button
                className="remove-btn"
                onClick={() => removeItem(item.id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">Your shopping list is empty.</p>
      )}
    </div>
  );
}
