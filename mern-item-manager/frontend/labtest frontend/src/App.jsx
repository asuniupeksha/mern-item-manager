import { useEffect, useState } from 'react';
import { getItems } from './api';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

function App() {
  // items state එක හිස් array එකකින් පටන් ගන්නවා
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await getItems();
        console.log('Backend response:', response.data);
        // response.data යනු array එකක්දැයි පරීක්ෂා කරන්න
        if (Array.isArray(response.data)) {
          setItems(response.data);
        } else {
          console.warn('Backend did not return an array:', response.data);
          setItems([]);
        }
      } catch (err) {
        console.error('Error fetching items:', err);
        setItems([]); // error එකක් ආවත් array එකක් තියාගන්න
      }
    };
    fetchItems();
  }, []);

  const handleItemAdded = (newItem) => {
    setItems(prevItems => [...prevItems, newItem]);
  };

  const handleItemDeleted = (id) => {
    setItems(prevItems => prevItems.filter(item => item._id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Item Manager</h1>
      <ItemForm onItemAdded={handleItemAdded} />
      <ItemList items={items} onItemDeleted={handleItemDeleted} />
    </div>
  );
}

export default App;