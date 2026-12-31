import { useEffect, useState } from 'react';
import api from '../api/axios';

const AdminDashboard = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => setData(res.data));
  }, []);

  if (!data) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-indigo-100 p-4 rounded-xl">
          <p className="text-sm">Total Complaints</p>
          <p className="text-2xl font-bold">{data.total}</p>
        </div>

        {Object.entries(data.byStatus).map(([status, count]) => (
          <div key={status} className="bg-white border p-4 rounded-xl">
            <p className="text-sm">{status}</p>
            <p className="text-2xl font-bold">{count}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-bold mb-4">Complaints by Category</h2>

        <div className="space-y-3">
          {data.byCategory.map((c) => (
            <div key={c._id} className="flex items-center gap-3">
              <span className="w-44 text-sm font-medium capitalize">{c._id}</span>

              <div className="flex-1 bg-slate-100 h-4 rounded overflow-hidden">
                <div className="bg-indigo-600 h-full" style={{ width: `${Math.min(100, (c.count / (data.total || 1)) * 100)}%` }}/>
              </div>
              
              <span className="text-sm font-semibold">{c.count}</span>
            </div>
          ))}
          {data.byCategory.length === 0 && (
            <p className="text-slate-500 text-sm">No complaints yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;