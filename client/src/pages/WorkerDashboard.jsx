import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';
import LoadingSpinner, { waitForMinimumSpinnerTime } from '../components/LoadingSpinner';

const WorkerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      const startedAt = Date.now();
      try {
        const res = await api.get('/worker/dashboard');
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
      <h1 className="text-2xl font-bold mb-6">Worker Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {[
          ['Total Assigned', data.stats.total],
          ['Assigned', data.stats.assigned],
          ['In Progress', data.stats.inProgress],
          ['Resolved', data.stats.resolved],
          ['Closed', data.stats.closed],
        ].map(([label, val]) => (
          <div key={label} className="bg-white border p-4 rounded-xl">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-bold">{val}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex justify-between mb-4">
          <h2 className="font-bold">Recent Assignments</h2>
          <Link to="/worker/complaints" className="text-indigo-600 text-sm hover:underline">
            View All
          </Link>
        </div>
        
        <ul className="divide-y">
          {data.recent.map((c) => (
            <li key={c._id} className="py-2 flex justify-between items-center">
              <Link to={`/complaints/${c._id}`} className="text-indigo-600 hover:underline">
                {c.complaintId} — {c.title}
              </Link>
              <span className="text-xs bg-slate-100 px-2 py-1 rounded">{c.status}</span>
            </li>
          ))}
        </ul>

        {data.recent.length === 0 && (
          <p className="text-slate-500 text-sm">No assignments yet.</p>
        )}
      </div>
    </div>
  );
};

export default WorkerDashboard;