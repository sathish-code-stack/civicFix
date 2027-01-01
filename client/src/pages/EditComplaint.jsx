import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const EditComplaint = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    address: '',
    pincode: '',
    landmark: '',
  });

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data));
    api.get(`/complaints/${id}`).then((res) => {
      const c = res.data;
      if (c.status !== 'Pending') {
        toast.error('Only pending complaints can be edited');
        return navigate('/citizen/complaints');
      }
      setForm({
        title: c.title || '',
        description: c.description || '',
        category: c.category || '',
        address: c.address || '',
        pincode: c.pincode || '',
        landmark: c.landmark || '',
      });
    });
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/complaints/${id}`, form);
      toast.success('Complaint updated');
      navigate(`/complaints/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">Edit Complaint</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <input placeholder="Title" maxLength={100} required className="w-full border p-2 rounded"
          value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}/>

        <textarea placeholder="Description" maxLength={500} required rows={4} className="w-full border p-2 rounded"
          value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}/>
        
        <select required className="w-full border p-2 rounded" value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}>
            
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>

        <input placeholder="Address" required className="w-full border p-2 rounded" value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}/>

        <div className="grid grid-cols-2 gap-4">
          <input placeholder="Pincode" required pattern="\d{6}" className="w-full border p-2 rounded"
            value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })}/>
          
          <input placeholder="Landmark (optional)" className="w-full border p-2 rounded" value={form.landmark}
            onChange={(e) => setForm({ ...form, landmark: e.target.value })}/>

        </div>

        <p className="text-xs text-slate-500">
          Note: Images cannot be changed after creation.
        </p>

        <button className="cursor-pointer bg-cyan-800 text-white px-6 py-2 rounded-lg hover:bg-cyan-900">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditComplaint;