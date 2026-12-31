import { useAuth } from '../context/AuthContext';
import CitizenDashboard from './CitizenDashboard';
import AdminDashboard from './AdminDashboard';
import WorkerDashboard from './WorkerDashboard';

const DashboardRouter = () => {
  const { user } = useAuth();
  if (user?.role === 'Admin') return <AdminDashboard />;
  if (user?.role === 'Worker') return <WorkerDashboard />;
  return <CitizenDashboard />;
};

export default DashboardRouter;