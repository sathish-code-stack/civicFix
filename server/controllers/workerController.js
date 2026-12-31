import Complaint from '../models/Complaint.js';
import { uploadManyToCloudinary } from '../utils/cloudinaryUpload.js';

export const getWorkerComplaints = async (req, res) => {
  const list = await Complaint.find({ assignedWorker: req.user._id }).sort({ createdAt: -1 });
  res.json(list);
};

export const getWorkerDashboard = async (req, res) => {
  const list = await Complaint.find({ assignedWorker: req.user._id }).sort({ createdAt: -1 });
  const stats = {
    total: list.length,
    assigned: list.filter((c) => c.status === 'Assigned').length,
    inProgress: list.filter((c) => c.status === 'In Progress').length,
    resolved: list.filter((c) => c.status === 'Resolved').length,
    closed: list.filter((c) => c.status === 'Closed').length,
  };
  res.json({ stats, recent: list.slice(0, 5) });
};

export const startWork = async (req, res) => {
  const c = await Complaint.findById(req.params.id);
  if (!c) return res.status(404).json({ message: 'Not found' });
  if (c.assignedWorker?.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not assigned to you' });
  }
  if (c.status !== 'Assigned') {
    return res.status(400).json({ message: 'Invalid status transition' });
  }

  c.status = 'In Progress';
  await c.save();
  res.json(c);
};

export const submitResolution = async (req, res) => {
  try {
    const files = req.files || [];
    if (files.length < 1 || files.length > 3) {
      return res.status(400).json({ message: 'Upload 1 to 3 proof images' });
    }

    const c = await Complaint.findById(req.params.id);
    if (!c) return res.status(404).json({ message: 'Not found' });
    if (c.assignedWorker?.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not assigned to you' });
    }
    if (c.status !== 'In Progress') {
      return res.status(400).json({ message: 'Complaint must be In Progress' });
    }

    const proofUrls = await uploadManyToCloudinary(files, 'civic-resolutions');

    c.resolution = {
      description: req.body.resolutionDescription,
      images: proofUrls,
      submittedAt: new Date(),
    };
    c.status = 'Resolved';
    await c.save();
    res.json(c);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};