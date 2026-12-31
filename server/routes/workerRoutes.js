import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  getWorkerComplaints,
  getWorkerDashboard,
  startWork,
  submitResolution,
} from '../controllers/workerController.js';

const router = Router();
router.use(protect, authorize('Worker'));

router.get('/dashboard', getWorkerDashboard);
router.get('/complaints', getWorkerComplaints);
router.patch('/complaints/:id/start', startWork);
router.patch('/complaints/:id/resolve', upload.array('images', 3), submitResolution);

export default router;