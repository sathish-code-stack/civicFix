import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    category: '',
    priority: '',
  });

  const load = async () => {
    const params = new URLSearchParams(filters).toString();
    const res = await api.get(`/admin/complaints?${params}`);
    setComplaints(res.data);
  };

  useEffect(() => {
    api.get('/admin/workers').then((res) => setWorkers(res.data));
  }, []);

  useEffect(() => {
    load();
  }, [filters]);

  const assignWorker = async (id, workerId) => {
    if (!workerId) return;
    try {
      await api.patch(`/admin/complaints/${id}/assign`, { workerId });
      toast.success('Worker assigned');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const updatePriority = async (id, priority) => {
    try {
      await api.patch(`/admin/complaints/${id}/priority`, { priority });
      toast.success('Priority updated');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const rejectComplaint = async (id) => {
    const reason = window.prompt('Enter rejection reason:');
    if (!reason) return;
    try {
      await api.patch(`/admin/complaints/${id}/reject`, { reason });
      toast.success('Complaint rejected');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const verifyResolution = async (id, action) => {
    try {
      await api.patch(`/admin/complaints/${id}/verify`, { action });
      toast.success(action === 'close' ? 'Complaint closed' : 'Returned to In Progress');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Manage All Complaints</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <input placeholder="Search title, ID, location..." className="border p-2 rounded"
          value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })}/>
        
        <select className="border p-2 rounded" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All Statuses</option>
          {['Pending', 'Assigned', 'In Progress', 'Resolved', 'Closed', 'Rejected'].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        
        <select className="border p-2 rounded" value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}>
          <option value="">All Priorities</option>
          {['Low', 'Medium', 'High'].map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        
        <input placeholder="Filter by category" className="border p-2 rounded" value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}/>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Title</th>
              <th className="p-3">Citizen</th>
              <th className="p-3">Status</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Assign Worker</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          
          <tbody className="divide-y">
            {complaints.map((c) => (
              <tr key={c._id}>
                <td className="p-3 font-mono">
                  <Link to={`/complaints/${c._id}`} className="text-indigo-600 hover:underline">
                    {c.complaintId}
                  </Link>
                </td>
                <td className="p-3">{c.title}</td>
                <td className="p-3">{c.citizen?.name || '-'}</td>
                <td className="p-3">{c.status}</td>
                <td className="p-3">
                  <select value={c.priority}
                    onChange={(e) => updatePriority(c._id, e.target.value)}
                    className="border rounded p-1" >
                    {['Low', 'Medium', 'High'].map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </td>
                
                <td className="p-3">
                  <select defaultValue={c.assignedWorker?._id || ''}
                    onChange={(e) => assignWorker(c._id, e.target.value)}
                    className="border rounded p-1">
                    <option value="">Select Worker</option>
                    {workers
                      .filter((w) => w.isActive)
                      .map((w) => (
                        <option key={w._id} value={w._id}>
                          {w.name}
                        </option>
                      ))}
                  </select>
                </td>
                
                <td className="p-3 space-x-2">
                  {c.status === 'Pending' && (
                    <button onClick={() => rejectComplaint(c._id)} className="text-red-600 hover:underline">
                      Reject
                    </button>
                  )}
                  {c.status === 'Resolved' && (
                    <>
                      <button onClick={() => verifyResolution(c._id, 'close')} className="text-green-600 font-semibold hover:underline">
                        Close
                      </button>
                      
                      <button onClick={() => verifyResolution(c._id, 'return')} className="text-amber-600 font-semibold hover:underline">
                        Return
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {complaints.length === 0 && (
          <p className="p-4 text-slate-500">No complaints match the filters.</p>
        )}
      </div>
    </div>
  );
};

export default AdminComplaints;