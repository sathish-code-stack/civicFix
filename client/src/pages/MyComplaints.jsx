import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);

  const load = () => api.get('/complaints/my').then((res) => setComplaints(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this pending complaint?')) return;
    try {
      await api.delete(`/complaints/${id}`);
      toast.success('Complaint deleted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">My Complaints</h2>
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          
          <tbody className="divide-y">
            {complaints.map((c) => (
              <tr key={c._id}>
                <td className="p-3 font-mono">{c.complaintId}</td>
                <td className="p-3">{c.title}</td>
                <td className="p-3">{c.category}</td>
                <td className="p-3">{c.status}</td>
                <td className="p-3 space-x-3">
                  
                  <Link to={`/complaints/${c._id}`} className="text-indigo-600 hover:underline">
                    View
                  </Link>

                  {c.status === 'Pending' && (
                    <>
                      <Link to={`/citizen/edit/${c._id}`} className="text-amber-600 hover:underline">
                        Edit
                      </Link>

                      <button onClick={() => handleDelete(c._id)} className="text-red-600 hover:underline">
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {complaints.length === 0 && (
          <p className="p-4 text-slate-500">No complaints found.</p>
        )}

      </div>
    </div>
  );
};

export default MyComplaints;