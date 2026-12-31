import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ComplaintDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [complaint, setComplaint] = useState(null);
  const [feedback, setFeedback] = useState({ rating: 5, comments: '' });
  const [resolutionDesc, setResolutionDesc] = useState('');
  const [proofFiles, setProofFiles] = useState([]);

  const load = () => api.get(`/complaints/${id}`).then((res) => setComplaint(res.data));

  useEffect(() => {
    load();
  }, [id]);

  if (!complaint) return <div className="p-6">Loading...</div>;

  const submitFeedback = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/complaints/${id}/feedback`, feedback);
      toast.success('Feedback submitted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const startWork = async () => {
    try {
      await api.patch(`/worker/complaints/${id}/start`);
      toast.success('Complaint marked In Progress');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const submitResolution = async (e) => {
    e.preventDefault();
    if (proofFiles.length < 1 || proofFiles.length > 3) {
      return toast.error('Upload 1 to 3 proof photos');
    }
    const fd = new FormData();
    fd.append('resolutionDescription', resolutionDesc);
    for (const file of proofFiles) fd.append('images', file);
    try {
      await api.patch(`/worker/complaints/${id}/resolve`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Resolution submitted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const adminVerify = async (action) => {
    try {
      await api.patch(`/admin/complaints/${id}/verify`, { action });
      toast.success(action === 'close' ? 'Complaint closed' : 'Returned to In Progress');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow mt-6 space-y-6">
      <div>

        <h2 className="text-2xl font-bold">
          {complaint.complaintId} — {complaint.title}
        </h2>

        <p className="text-sm text-slate-500">
          Status: <strong>{complaint.status}</strong> | Priority:{' '}
          <strong>{complaint.priority}</strong>
        </p>

        <p className="mt-3">{complaint.description}</p>
        <p className="text-sm mt-2 text-slate-600">
          <strong>Category:</strong> {complaint.category} | <strong>Address:</strong>{' '}
          {complaint.address}, {complaint.pincode}
          {complaint.landmark && ` (${complaint.landmark})`}
        </p>
        {complaint.assignedWorker && (
          <p className="text-sm mt-1 text-slate-600">
            <strong>Assigned Worker:</strong> {complaint.assignedWorker.name}
          </p>
        )}
        {complaint.rejectionReason && (
          <p className="text-red-600 text-sm mt-2">
            Rejection Reason: {complaint.rejectionReason}
          </p>
        )}

        {user.role === 'Citizen' && complaint.status === 'Pending' && (
          <Link to={`/citizen/edit/${complaint._id}`}
            className="inline-block mt-3 text-sm bg-amber-500 text-white px-4 py-1.5 rounded">
            Edit Complaint
          </Link>
        )}
      </div>

      <div>
        <h3 className="font-semibold mb-2">Citizen Photos</h3>

        <div className="flex gap-3 flex-wrap">
          {complaint.images.map((img, i) => (
            <img key={i} src={img} alt="issue" className="w-32 h-32 object-cover rounded" />
          ))}
        </div>
      </div>

      {complaint.resolution && (
        <div className="border-t pt-4">
          <h3 className="font-semibold">Resolution Proof</h3>
          <p className="text-sm mt-1">{complaint.resolution.description}</p>
          <div className="flex gap-3 mt-2 flex-wrap">
            {complaint.resolution.images.map((img, i) => (
              <img key={i} src={img} alt="proof" className="w-28 h-28 object-cover rounded" />
            ))}
          </div>
        </div>
      )}

      {user.role === 'Worker' && complaint.status === 'Assigned' && (
        <button onClick={startWork} className="bg-indigo-600 text-white px-5 py-2 rounded">
          Start Work
        </button>
      )}

      {user.role === 'Worker' && complaint.status === 'In Progress' && (
        <form onSubmit={submitResolution} className="border-t pt-4 space-y-3">
          <h3 className="font-semibold">Submit Resolution</h3>

          <textarea required placeholder="Resolution description..." className="w-full border p-2 rounded" value={resolutionDesc}
            onChange={(e) => setResolutionDesc(e.target.value)}/>

          <input type="file" multiple required  accept="image/*"
            onChange={(e) => setProofFiles(Array.from(e.target.files).slice(0, 3))} />

          <button className="bg-green-600 text-white px-5 py-2 rounded">
            Submit Proof
          </button>
        </form>
      )}

      {user.role === 'Admin' && complaint.status === 'Resolved' && (
        <div className="border-t pt-4 flex gap-3">
          <button onClick={() => adminVerify('close')} className="bg-green-600 text-white px-5 py-2 rounded">
            Close Complaint
          </button>
          
          <button onClick={() => adminVerify('return')} className="bg-amber-600 text-white px-5 py-2 rounded">
            Return to In Progress
          </button>
        </div>
      )}

      {user.role === 'Citizen' && complaint.status === 'Closed' && !complaint.feedback && (
        <form onSubmit={submitFeedback} className="border-t pt-4 space-y-3">
          <h3 className="font-semibold">Provide Feedback</h3>

          <select className="border p-2 rounded" value={feedback.rating}
            onChange={(e) => setFeedback({ ...feedback, rating: Number(e.target.value) })}>
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
                Rating: {r}
              </option>
            ))}
          </select>

          <textarea required placeholder="Comments..." className="w-full border p-2 rounded"
            value={feedback.comments}
            onChange={(e) => setFeedback({ ...feedback, comments: e.target.value })} />
          <button className="bg-indigo-600 text-white px-5 py-2 rounded">
            Submit Feedback
          </button>

        </form>
      )}

      {complaint.feedback?.rating && (
        <div className="border-t pt-4">
          <h3 className="font-semibold">Citizen Feedback</h3>
          <p>Rating: {complaint.feedback.rating}/5</p>
          <p className="text-sm text-slate-600">{complaint.feedback.comments}</p>
        </div>
      )}
    </div>
  );
};

export default ComplaintDetails;