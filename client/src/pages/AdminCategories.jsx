import { useEffect, useState } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');

  const load = () => api.get('/categories').then((res) => setCategories(res.data));

  useEffect(() => {
    load();
  }, []);

  const addCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/categories', { name });
      toast.success('Category added');
      setName('');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const deleteCategory = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Deleted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Categories</h2>
      
      <form onSubmit={addCategory} className="flex gap-2 mb-6">        
        <input required placeholder="New category name" className="border p-2 rounded flex-1"
          value={name} onChange={(e) => setName(e.target.value)}/>
        
        <button className="bg-cyan-800 cursor-pointer text-white px-4 py-2 rounded">Add</button>
      </form>

      <ul className="bg-white rounded-xl shadow divide-y">
        {categories.map((cat) => (
          <li key={cat._id} className="p-3 flex justify-between items-center">
            <span className="capitalize">{cat.name}</span>
            <button onClick={() => deleteCategory(cat._id)}
              className="cursor-pointer text-red-600 text-sm hover:underline">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminCategories;