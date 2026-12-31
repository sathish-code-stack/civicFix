import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema(
  {
    complaintId: { type: String, unique: true, required: true },
    title: { type: String, required: true, maxlength: 100 },
    description: { type: String, required: true, maxlength: 500 },
    category: { type: String, required: true },
    address: { type: String, required: true },
    pincode: { type: String, required: true, match: /^\d{6}$/ },
    landmark: { type: String },
    images: [{ type: String }], // Cloudinary secure URLs
    status: {
      type: String,
      enum: ['Pending', 'Assigned', 'In Progress', 'Resolved', 'Closed', 'Rejected'],
      default: 'Pending',
    },
    priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
    citizen: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assignedWorker: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    rejectionReason: { type: String },
    resolution: {
      description: String,
      images: [String], // Cloudinary secure URLs
      submittedAt: Date,
    },
    feedback: {
      rating: { type: Number, min: 1, max: 5 },
      comments: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Complaint', complaintSchema);