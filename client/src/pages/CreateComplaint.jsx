import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const CreateComplaint = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    address: '',
    pincode: '',
    landmark: '',
  });
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length < 1 || images.length > 3) {
      return toast.error('Please upload 1 to 3 images');
    }
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    for (const img of images) fd.append('images', img);

    try {
      await api.post('/complaints', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Complaint created');
      navigate('/citizen/complaints');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create complaint');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow mt-6">
      <h2 className="text-2xl font-bold mb-4">Report Civic Issue</h2>
      <form onSubmit={handleSubmit} className="space-y-4">

        <input placeholder="Title (max 100 chars)" maxLength={100} required className="w-full border p-2 rounded"
          value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}/>

        <textarea placeholder="Description (max 500 chars)" maxLength={500} required rows={4}
          className="w-full border p-2 rounded" value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />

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
          <input placeholder="6-digit Pincode" required pattern="\d{6}" className="w-full border p-2 rounded"
            value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })}/>
          <input placeholder="Landmark (optional)" className="w-full border p-2 rounded"
            value={form.landmark} onChange={(e) => setForm({ ...form, landmark: e.target.value })}/>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Upload Images (1–3)</label>
          <input className='cursor-pointer' type="file" accept="image/*" multiple required
            onChange={(e) => setImages(Array.from(e.target.files).slice(0, 3))} />
        </div>

        <button className="bg-indigo-600 text-white px-6 py-2 cursor-pointer rounded-lg hover:bg-indigo-700">
          Submit Complaint
        </button>
      </form>
    </div>
  );
};

export default CreateComplaint;