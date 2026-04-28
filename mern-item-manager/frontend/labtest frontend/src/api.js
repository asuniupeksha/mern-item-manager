import axios from 'axios';

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export const getItems = () => API.get('/items');
export const createItem = (newItem) => API.post('/items', newItem);
export const deleteItem = (id) => API.delete(`/items/${id}`);