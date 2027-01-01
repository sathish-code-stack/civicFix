import { useEffect, useState } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';
import LoadingSpinner, { waitForMinimumSpinnerTime } from '../components/LoadingSpinner';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      const startedAt = Date.now();
      try {
        const res = await api.get('/admin/dashboard');
        setData(res.data);
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load dashboard');
      } finally {
        await waitForMinimumSpinnerTime(startedAt);
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) return <LoadingSpinner label="Loading dashboard..." className="p-6" />;
  if (!data) return <p className="p-6 text-center text-slate-600">Unable to load dashboard.</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-cyan-800 p-4 rounded-xl text-white">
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
                <div className="bg-blue-50 h-full" style={{ width: `${Math.min(100, (c.count / (data.total || 1)) * 100)}%` }}/>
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