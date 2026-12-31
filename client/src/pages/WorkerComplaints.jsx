import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const WorkerComplaints = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    api.get('/worker/complaints').then((res) => setComplaints(res.data));
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">My Assigned Complaints</h2>
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Status</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {complaints.map((c) => (
              <tr key={c._id}>
                <td className="p-3 font-mono">{c.complaintId}</td>
                <td className="p-3">{c.title}</td>
                <td className="p-3">{c.category}</td>
                <td className="p-3">{c.status}</td>
                <td className="p-3">{c.priority}</td>
                <td className="p-3">
                  <Link to={`/complaints/${c._id}`} className="text-indigo-600 hover:underline">
                    Open
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {complaints.length === 0 && (
          <p className="p-4 text-slate-500">No complaints assigned.</p>
        )}
      </div>
    </div>
  );
};

export default WorkerComplaints;