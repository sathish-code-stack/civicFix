import User from '../models/User.js';
import Complaint from '../models/Complaint.js';
import { hashPassword } from '../utils/hash.js';

export const getDashboard = async (req, res) => {
  const total = await Complaint.countDocuments();
  const statuses = ['Pending', 'Assigned', 'In Progress', 'Resolved', 'Closed', 'Rejected'];
  const byStatus = {};
  for (const s of statuses) byStatus[s] = await Complaint.countDocuments({ status: s });

  const byCategory = await Complaint.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);

  res.json({ total, byStatus, byCategory });
};

export const getAllComplaints = async (req, res) => {
  const { search, status, category, priority } = req.query;
  const query = {};
  if (status) query.status = status;
  if (category) query.category = category;
  if (priority) query.priority = priority;
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { complaintId: { $regex: search, $options: 'i' } },
      { address: { $regex: search, $options: 'i' } },
    ];
  }

  const list = await Complaint.find(query)
    .populate('assignedWorker', 'name email')
    .populate('citizen', 'name email')
    .sort({ createdAt: -1 });
  res.json(list);
};

export const assignWorker = async (req, res) => {
  const { workerId } = req.body;
  const worker = await User.findOne({ _id: workerId, role: 'Worker', isActive: true });
  if (!worker) return res.status(400).json({ message: 'Worker must be active' });

  const c = await Complaint.findById(req.params.id);
  if (!c || ['Closed', 'Rejected'].includes(c.status)) {
    return res.status(400).json({ message: 'Cannot assign this complaint' });
  }

  c.assignedWorker = worker._id;
  c.status = 'Assigned';
  await c.save();
  res.json(c);
};

export const setPriority = async (req, res) => {
  const c = await Complaint.findByIdAndUpdate(
    req.params.id,
    { priority: req.body.priority },
    { new: true }
  );
  res.json(c);
};

export const rejectComplaint = async (req, res) => {
  const { reason } = req.body;
  if (!reason) return res.status(400).json({ message: 'Rejection reason required' });

  const c = await Complaint.findById(req.params.id);
  if (!c || c.status !== 'Pending') {
    return res.status(400).json({ message: 'Only pending complaints can be rejected' });
  }

  c.status = 'Rejected';
  c.rejectionReason = reason;
  await c.save();
  res.json(c);
};

export const verifyResolution = async (req, res) => {
  const { action } = req.body;
  const c = await Complaint.findById(req.params.id);
  if (!c || c.status !== 'Resolved') {
    return res.status(400).json({ message: 'Only resolved complaints can be verified' });
  }

  if (action === 'close') c.status = 'Closed';
  else if (action === 'return') c.status = 'In Progress';
  else return res.status(400).json({ message: 'Invalid action' });

  await c.save();
  res.json(c);
};

export const getWorkers = async (req, res) => {
  const workers = await User.find({ role: 'Worker' }).select('-password');
  res.json(workers);
};

export const getCitizens = async (req, res) => {
  const citizens = await User.find({ role: 'Citizen' }).select('-password');
  res.json(citizens);
};

export const createWorker = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;
    const exists = await User.findOne({ email: email?.toLowerCase() });
    if (exists) return res.status(400).json({ message: 'Email already exists' });

    const worker = await User.create({
      name,
      email: email.toLowerCase(),
      mobile,
      password: hashPassword(password),
      role: 'Worker',
    });
    res.status(201).json({ _id: worker._id, name: worker.name, email: worker.email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const toggleUserActive = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user || user.role === 'Admin') {
    return res.status(400).json({ message: 'Invalid user' });
  }
  user.isActive = !user.isActive;
  await user.save();
  res.json({ message: 'Updated', isActive: user.isActive });
};