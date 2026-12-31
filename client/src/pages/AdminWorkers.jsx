import { useEffect, useState } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const AdminWorkers = () => {
  const [workers, setWorkers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' });

  const load = () => api.get('/admin/workers').then((res) => setWorkers(res.data));

  useEffect(() => {
    load();
  }, []);

  const createWorker = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/workers', form);
      toast.success('Worker created');
      setForm({ name: '', email: '', mobile: '', password: '' });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const toggleActive = async (id) => {
    try {
      await api.patch(`/admin/users/${id}/toggle`);
      toast.success('Status updated');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Workers</h2>

      <form onSubmit={createWorker} className="bg-white p-4 rounded-xl shadow grid grid-cols-1 md:grid-cols-5 gap-2 mb-6">
        <input required placeholder="Name" className="border p-2 rounded" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input required type="email" placeholder="Email" className="border p-2 rounded" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}/>

        <input required placeholder="Mobile" className="border p-2 rounded" value={form.mobile}
          onChange={(e) => setForm({ ...form, mobile: e.target.value })}/>

        <input required type="password" placeholder="Password" className="border p-2 rounded"
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}/>
        
        <button className="bg-indigo-600 text-white rounded px-4 py-2">Add Worker</button>
      </form>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Mobile</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {workers.map((w) => (
              <tr key={w._id}>
                <td className="p-3">{w.name}</td>
                <td className="p-3">{w.email}</td>
                <td className="p-3">{w.mobile}</td>
                <td className="p-3">{w.isActive ? 'Active' : 'Inactive'}</td>
                <td className="p-3">
                  <button onClick={() => toggleActive(w._id)} className="text-indigo-600 hover:underline">
                    {w.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          
        </table>
        {workers.length === 0 && (
          <p className="p-4 text-slate-500">No workers created yet.</p>
        )}
      </div>
    </div>
  );
};

export default AdminWorkers;