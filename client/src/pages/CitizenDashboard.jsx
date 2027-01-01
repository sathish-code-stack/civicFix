import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { PlusCircle, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import LoadingSpinner, { waitForMinimumSpinnerTime } from '../components/LoadingSpinner';

const CitizenDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      const startedAt = Date.now();
      try {
        const res = await api.get('/complaints/citizen/dashboard');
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

  const cards = [
    { label: 'Total', value: data.stats.total, color: 'bg-blue-100 text-blue-800' },
    { label: 'Pending', value: data.stats.pending, color: 'bg-yellow-100 text-yellow-800' },
    { label: 'In Progress', value: data.stats.inProgress, color: 'bg-blue-50 text-black' },
    { label: 'Resolved', value: data.stats.resolved, color: 'bg-green-100 text-green-800' },
    { label: 'Closed', value: data.stats.closed, color: 'bg-gray-200 text-gray-800' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Citizen Dashboard</h1>
        <Link to="/citizen/create" className="flex items-center gap-2 bg-cyan-800 text-white px-4 py-2 rounded-lg hover:bg-cyan-900">
          <PlusCircle className="w-5 h-5" /> Report New Issue
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className={`p-4 rounded-xl font-semibold ${c.color}`}>
            <p className="text-sm">{c.label}</p>
            <p className="text-2xl mt-1">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <FileText className="w-5 h-5" /> Recent Complaints
          </h2>

          <Link to="/citizen/complaints" className="text-indigo-600 text-sm hover:underline">
            View All
          </Link>
          
        </div>
        {data.recent.length === 0 ? (
          <p className="text-slate-500">No complaints submitted yet.</p>
        ) : (
          <ul className="divide-y">
            {data.recent.map((c) => (
              <li key={c._id} className="py-3 flex justify-between items-center">
                <div>

                  <Link to={`/complaints/${c._id}`} className="font-semibold text-indigo-600 hover:underline">
                    {c.complaintId} - {c.title}
                  </Link>
                  <p className="text-xs text-slate-500">
                    {c.category} | {c.address}
                  </p>
                </div>

                <span className="text-xs px-2 py-1 rounded bg-slate-100 font-medium">
                  {c.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CitizenDashboard;