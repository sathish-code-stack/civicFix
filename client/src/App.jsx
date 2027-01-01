import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import DashboardRouter from './pages/DashboardRouter';
import CreateComplaint from './pages/CreateComplaint';
import EditComplaint from './pages/EditComplaint';
import MyComplaints from './pages/MyComplaints';
import ComplaintDetails from './pages/ComplaintDetails';
import AdminComplaints from './pages/AdminComplaints';
import AdminWorkers from './pages/AdminWorkers';
import AdminCitizens from './pages/AdminCitizens';
import AdminCategories from './pages/AdminCategories';
import WorkerComplaints from './pages/WorkerComplaints';
import Footer from './components/Footer';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <Toaster position="top-center" />
          <main className="flex-1">
            <div className="min-h-[calc(100vh-4rem)]">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<ProtectedRoute> <DashboardRouter /> </ProtectedRoute>}/>
                <Route path="/profile" element={<ProtectedRoute> <Profile /> </ProtectedRoute>}/>
                <Route path="/complaints/:id" element={<ProtectedRoute> <ComplaintDetails /> </ProtectedRoute>}/>

                {/* Citizen */}
                <Route path="/citizen/create" element={<ProtectedRoute allowedRoles={['Citizen']}> <CreateComplaint /> </ProtectedRoute>}/>
                <Route path="/citizen/edit/:id" element={<ProtectedRoute allowedRoles={['Citizen']}> <EditComplaint /> </ProtectedRoute>}/>
                <Route path="/citizen/complaints" element={<ProtectedRoute allowedRoles={['Citizen']}> <MyComplaints /> </ProtectedRoute>}/>

                {/* Admin */}
                <Route path="/admin/complaints" element={<ProtectedRoute allowedRoles={['Admin']}> <AdminComplaints /> </ProtectedRoute>}/>
                <Route path="/admin/workers" element={<ProtectedRoute allowedRoles={['Admin']}> <AdminWorkers /> </ProtectedRoute> }/>
                <Route path="/admin/citizens" element={<ProtectedRoute allowedRoles={['Admin']}> <AdminCitizens /> </ProtectedRoute>}/>
                <Route path="/admin/categories" element={<ProtectedRoute allowedRoles={['Admin']}> <AdminCategories /> </ProtectedRoute>}/>

                {/* Worker */}
                <Route path="/worker/complaints" element={<ProtectedRoute allowedRoles={['Worker']}> <WorkerComplaints /> </ProtectedRoute>}/>

                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </div>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}