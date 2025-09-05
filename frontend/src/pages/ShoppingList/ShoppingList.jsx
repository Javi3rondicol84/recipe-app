import { useState } from 'react';
import './ShoppingList.css';

export default function ShoppingList() {
  // Lista simulada, más adelante se reemplaza por datos de backend
  const [items, setItems] = useState([
    { id: 1, name: 'Tomatoes', checked: false },
    { id: 2, name: 'Flour', checked: true },
    { id: 3, name: 'Milk', checked: false },
  ]);
  const [newItem, setNewItem] = useState('');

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
