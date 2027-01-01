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
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">My Complaints</h2>
        <p className="mt-2 text-sm text-slate-500">View and manage the issues you have reported.</p>
      </div>
      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-175 text-left text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          
          <tbody className="divide-y">
            {complaints.map((c) => (
              <tr key={c._id}>
                <td className="p-4 font-mono">{c.complaintId}</td>
                <td className="p-4">{c.title}</td>
                <td className="p-4">{c.category}</td>
                <td className="p-4">{c.status}</td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    <Link to={`/complaints/${c._id}`} className="text-indigo-600 hover:underline">
                      View
                    </Link>

                    {c.status === 'Pending' && (
                      <>
                        <Link to={`/citizen/edit/${c._id}`} className="text-amber-600 hover:underline">
                          Edit
                        </Link>

                        <button onClick={() => handleDelete(c._id)} className="cursor-pointer text-red-600 hover:underline">
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {complaints.length === 0 && (
          <p className="border-t border-slate-100 p-6 text-center text-slate-500">No complaints found.</p>
        )}

      </div>
    </div>
  );
};

export default MyComplaints;