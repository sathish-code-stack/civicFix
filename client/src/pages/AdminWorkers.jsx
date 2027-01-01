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
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <h2 className="mb-6 text-left text-2xl font-bold">Manage Workers</h2>

      <form onSubmit={createWorker} className="mb-8 grid grid-cols-1 gap-4 rounded-xl bg-white p-5 shadow md:grid-cols-2 xl:grid-cols-5">
        <input required placeholder="Name" className="w-full rounded border px-3 py-2" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input required type="email" placeholder="Email" className="w-full rounded border px-3 py-2" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}/>

        <input required placeholder="Mobile" className="w-full rounded border px-3 py-2" value={form.mobile}
          onChange={(e) => setForm({ ...form, mobile: e.target.value })}/>

        <input required type="password" placeholder="Password" className="w-full rounded border px-3 py-2"
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}/>
        
        <button className="w-full cursor-pointer rounded bg-cyan-800 px-4 py-2 text-white transition-colors hover:bg-cyan-900">
          Add Worker
        </button>
      </form>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Mobile</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {workers.map((w) => (
              <tr key={w._id}>
                <td className="p-4">{w.name}</td>
                <td className="p-4">{w.email}</td>
                <td className="p-4">{w.mobile}</td>
                <td className="p-4">{w.isActive ? 'Active' : 'Inactive'}</td>
                <td className="p-4">
                  <button onClick={() => toggleActive(w._id)} className="cursor-pointer text-cyan-800 hover:underline">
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