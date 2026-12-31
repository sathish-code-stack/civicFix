import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  getDashboard,
  getAllComplaints,
  assignWorker,
  setPriority,
  rejectComplaint,
  verifyResolution,
  getWorkers,
  getCitizens,
  createWorker,
  toggleUserActive,
} from '../controllers/adminController.js';

const router = Router();
router.use(protect, authorize('Admin'));

router.get('/dashboard', getDashboard);
router.get('/complaints', getAllComplaints);
router.patch('/complaints/:id/assign', assignWorker);
router.patch('/complaints/:id/priority', setPriority);
router.patch('/complaints/:id/reject', rejectComplaint);
router.patch('/complaints/:id/verify', verifyResolution);
router.get('/workers', getWorkers);
router.post('/workers', createWorker);
router.get('/citizens', getCitizens);
router.patch('/users/:id/toggle', toggleUserActive);

export default router;