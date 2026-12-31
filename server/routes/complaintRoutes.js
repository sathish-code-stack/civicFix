import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  createComplaint,
  getMyComplaints,
  getCitizenDashboard,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  submitFeedback,
} from '../controllers/complaintController.js';

const router = Router();

router.post('/', protect, authorize('Citizen'), upload.array('images', 3), createComplaint);
router.get('/my', protect, authorize('Citizen'), getMyComplaints);
router.get('/citizen/dashboard', protect, authorize('Citizen'), getCitizenDashboard);
router.get('/:id', protect, getComplaintById);
router.put('/:id', protect, authorize('Citizen'), updateComplaint);
router.delete('/:id', protect, authorize('Citizen'), deleteComplaint);
router.post('/:id/feedback', protect, authorize('Citizen'), submitFeedback);

export default router;