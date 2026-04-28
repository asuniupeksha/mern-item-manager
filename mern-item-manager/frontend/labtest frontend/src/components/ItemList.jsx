import { deleteItem } from '../api';

export default function ItemList({ items = [], onItemDeleted }) {
  const handleDelete = async (id) => {
    try {
      await deleteItem(id);
      onItemDeleted(id);
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  return (
    <ul>
      {items.map((item) => (
        <li key={item._id}>
          <strong>{item.name}</strong> - {item.description}
          <button onClick={() => handleDelete(item._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}