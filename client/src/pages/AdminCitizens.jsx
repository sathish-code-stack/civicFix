import { useEffect, useState } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const AdminCitizens = () => {
  const [citizens, setCitizens] = useState([]);

  const load = () => api.get('/admin/citizens').then((res) => setCitizens(res.data));

  useEffect(() => {
    load();
  }, []);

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
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Registered Citizens</h2>
        <p className="mt-2 text-sm text-slate-500">View citizen accounts and manage their access.</p>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-175 text-left text-sm">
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
            {citizens.map((c) => (
              <tr key={c._id}>
                <td className="p-4">{c.name}</td>
                <td className="p-4">{c.email}</td>
                <td className="p-4">{c.mobile}</td>
                <td className="p-4">{c.isActive ? 'Active' : 'Inactive'}</td>
                <td className="p-4">
                  <button onClick={() => toggleActive(c._id)} className="cursor-pointer text-cyan-800 hover:underline">
                    {c.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {citizens.length === 0 && (
          <p className="border-t border-slate-100 p-6 text-center text-slate-500">No citizens registered yet.</p>
        )}
      </div>
    </div>
  );
};

export default AdminCitizens;