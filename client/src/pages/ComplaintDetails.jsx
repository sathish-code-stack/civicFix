import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import LoadingSpinner, { waitForMinimumSpinnerTime } from '../components/LoadingSpinner';

const ComplaintDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ rating: 5, comments: '' });
  const [resolutionDesc, setResolutionDesc] = useState('');
  const [proofFiles, setProofFiles] = useState([]);

  const load = useCallback(async () => {
    const startedAt = Date.now();
    setLoading(true);
    try {
      const res = await api.get(`/complaints/${id}`);
      setComplaint(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load complaint');
    } finally {
      await waitForMinimumSpinnerTime(startedAt);
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) return <LoadingSpinner label="Loading complaint..." className="p-6" />;
  if (!complaint) return <p className="p-6 text-center text-slate-600">Unable to load complaint.</p>;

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
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="space-y-8 rounded-xl bg-white p-6 shadow md:p-8">
        <div className="space-y-4 border-b border-slate-200 pb-6">
          <h2 className="text-2xl font-bold md:text-3xl">
            {complaint.complaintId} — {complaint.title}
          </h2>

          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
              Status: <strong>{complaint.status}</strong>
            </span>
            <span className="rounded-full bg-cyan-800 px-3 py-1 text-white">
              Priority: <strong>{complaint.priority}</strong>
            </span>
          </div>

          <p className="leading-7 text-slate-700">{complaint.description}</p>
          <p className="text-sm leading-6 text-slate-600">
            <strong>Category:</strong> {complaint.category} | <strong>Address:</strong>{' '}
            {complaint.address}, {complaint.pincode}
            {complaint.landmark && ` (${complaint.landmark})`}
          </p>
          {complaint.assignedWorker && (
            <p className="text-sm text-slate-600">
              <strong>Assigned Worker:</strong> {complaint.assignedWorker.name}
            </p>
          )}
          {complaint.rejectionReason && (
            <p className="text-sm text-red-600">
              Rejection Reason: {complaint.rejectionReason}
            </p>
          )}

          {user.role === 'Citizen' && complaint.status === 'Pending' && (
            <Link to={`/citizen/edit/${complaint._id}`}
              className="inline-block rounded bg-amber-500 px-4 py-2 text-sm text-white transition-colors hover:bg-amber-600">
              Edit Complaint
            </Link>
          )}
        </div>

        <div>
          <h3 className="mb-3 font-semibold">Citizen Photos</h3>

          <div className="flex flex-wrap gap-4">
            {complaint.images.map((img, i) => (
              <img key={i} src={img} alt="issue" className="h-32 w-32 rounded-lg object-cover" />
            ))}
          </div>
        </div>

        {complaint.resolution && (
          <div className="border-t border-slate-200 pt-6">
            <h3 className="mb-2 font-semibold">Resolution Proof</h3>
            <p className="leading-6 text-slate-700">{complaint.resolution.description}</p>
            <div className="mt-4 flex flex-wrap gap-4">
              {complaint.resolution.images.map((img, i) => (
                <img key={i} src={img} alt="proof" className="h-28 w-28 rounded-lg object-cover" />
              ))}
            </div>
          </div>
        )}

        {user.role === 'Worker' && complaint.status === 'Assigned' && (
          <button onClick={startWork} className="cursor-pointer rounded bg-cyan-800 px-5 py-2 text-white transition-colors hover:bg-cyan-900">
            Start Work
          </button>
        )}

        {user.role === 'Worker' && complaint.status === 'In Progress' && (
          <form onSubmit={submitResolution} className="space-y-4 border-t border-slate-200 pt-6">
            <h3 className="font-semibold">Submit Resolution</h3>

            <textarea required placeholder="Resolution description..." className="min-h-28 w-full rounded-lg border p-3" value={resolutionDesc}
              onChange={(e) => setResolutionDesc(e.target.value)}/>

            <input type="file" multiple required accept="image/*" className="block w-full text-sm text-slate-600"
              onChange={(e) => setProofFiles(Array.from(e.target.files).slice(0, 3))} />

            <button className="cursor-pointer rounded bg-green-600 px-5 py-2 text-white transition-colors hover:bg-green-700">
              Submit Proof
            </button>
          </form>
        )}

        {user.role === 'Admin' && complaint.status === 'Resolved' && (
          <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-6">
            <button onClick={() => adminVerify('close')} className="cursor-pointer rounded bg-green-600 px-5 py-2 text-white transition-colors hover:bg-green-700">
              Close Complaint
            </button>

            <button onClick={() => adminVerify('return')} className="cursor-pointer rounded bg-amber-600 px-5 py-2 text-white transition-colors hover:bg-amber-700">
              Return to In Progress
            </button>
          </div>
        )}

        {user.role === 'Citizen' && complaint.status === 'Closed' && !complaint.feedback && (
          <form onSubmit={submitFeedback} className="space-y-4 border-t border-slate-200 pt-6">
            <h3 className="font-semibold">Provide Feedback</h3>

            <select className="cursor-pointer rounded border p-2" value={feedback.rating}
              onChange={(e) => setFeedback({ ...feedback, rating: Number(e.target.value) })}>
              {[1, 2, 3, 4, 5].map((r) => (
                <option key={r} value={r}>
                  Rating: {r}
                </option>
              ))}
            </select>

            <textarea required placeholder="Comments..." className="min-h-28 w-full rounded-lg border p-3"
              value={feedback.comments}
              onChange={(e) => setFeedback({ ...feedback, comments: e.target.value })} />
            <button className="cursor-pointer rounded bg-cyan-800 px-5 py-2 text-white transition-colors hover:bg-cyan-900">
              Submit Feedback
            </button>
          </form>
        )}

        {complaint.feedback?.rating && (
          <div className="space-y-2 border-t border-slate-200 pt-6">
            <h3 className="font-semibold">Citizen Feedback</h3>
            <p>Rating: {complaint.feedback.rating}/5</p>
            <p className="text-sm leading-6 text-slate-600">{complaint.feedback.comments}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplaintDetails;