import Complaint from '../models/Complaint.js';
import Counter from '../models/Counter.js';
import { uploadManyToCloudinary } from '../utils/cloudinaryUpload.js';

const generateComplaintId = async () => {
  const counter = await Counter.findByIdAndUpdate(
    'complaint',
    { $inc: { seq: 1 } },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  return `CMP-${String(counter.seq).padStart(4, '0')}`;
};

export const createComplaint = async (req, res) => {
  try {
    const files = req.files || [];
    if (files.length < 1 || files.length > 3) {
      return res.status(400).json({ message: 'Upload between 1 and 3 images' });
    }

    const imageUrls = await uploadManyToCloudinary(files, 'civic-issues');
    const complaintId = await generateComplaintId();

    const complaint = await Complaint.create({
      ...req.body,
      complaintId,
      citizen: req.user._id,
      images: imageUrls,
    });

    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyComplaints = async (req, res) => {
  const list = await Complaint.find({ citizen: req.user._id }).sort({ createdAt: -1 });
  res.json(list);
};

export const getCitizenDashboard = async (req, res) => {
  const mine = await Complaint.find({ citizen: req.user._id }).sort({ createdAt: -1 });
  const stats = {
    total: mine.length,
    pending: mine.filter((c) => c.status === 'Pending').length,
    inProgress: mine.filter((c) => c.status === 'In Progress').length,
    resolved: mine.filter((c) => c.status === 'Resolved').length,
    closed: mine.filter((c) => c.status === 'Closed').length,
  };
  res.json({ stats, recent: mine.slice(0, 5) });
};

export const getComplaintById = async (req, res) => {
  const c = await Complaint.findById(req.params.id).populate('assignedWorker', 'name email');
  if (!c) return res.status(404).json({ message: 'Complaint not found' });

  if (req.user.role === 'Citizen' && c.citizen.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  if (req.user.role === 'Worker' && c.assignedWorker?._id.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  res.json(c);
};

export const updateComplaint = async (req, res) => {
  try {
    const c = await Complaint.findById(req.params.id);
    if (!c) return res.status(404).json({ message: 'Not found' });
    if (c.citizen.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (c.status !== 'Pending') {
      return res.status(400).json({ message: 'Only pending complaints can be edited' });
    }

    const { title, description, category, address, pincode, landmark } = req.body;
    Object.assign(c, { title, description, category, address, pincode, landmark });
    await c.save();
    res.json(c);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteComplaint = async (req, res) => {
  const c = await Complaint.findById(req.params.id);
  if (!c) return res.status(404).json({ message: 'Not found' });
  if (c.citizen.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  if (c.status !== 'Pending') {
    return res.status(400).json({ message: 'Only pending complaints can be deleted' });
  }

  await c.deleteOne();
  res.json({ message: 'Deleted' });
};

export const submitFeedback = async (req, res) => {
  const { rating, comments } = req.body;
  const c = await Complaint.findById(req.params.id);
  if (!c) return res.status(404).json({ message: 'Not found' });
  if (c.citizen.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  if (c.status !== 'Closed') {
    return res.status(400).json({ message: 'Feedback allowed only after closure' });
  }
  if (c.feedback?.rating) {
    return res.status(400).json({ message: 'Feedback already submitted' });
  }
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Rating must be 1-5' });
  }

  c.feedback = { rating, comments };
  await c.save();
  res.json(c);
};