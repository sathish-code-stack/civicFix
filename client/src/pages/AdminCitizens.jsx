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
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Registered Citizens</h2>
      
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
            {citizens.map((c) => (
              <tr key={c._id}>
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">{c.mobile}</td>
                <td className="p-3">{c.isActive ? 'Active' : 'Inactive'}</td>
                <td className="p-3">
                  
                  <button onClick={() => toggleActive(c._id)} className="text-indigo-600 hover:underline">
                    {c.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                  
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {citizens.length === 0 && (
          <p className="p-4 text-slate-500">No citizens registered yet.</p>
        )}

      </div>
    </div>
  );
};

export default AdminCitizens;