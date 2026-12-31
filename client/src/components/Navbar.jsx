import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Home, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) return null;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-indigo-500 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <Link to="/dashboard" className="text-xl font-bold flex items-center gap-2">
                    <Home className="w-6 h-6" /> CivicFix
                </Link>

                <div className="flex flex-wrap items-center gap-4 text-sm">
                    <Link to="/dashboard" className="hover:text-indigo-200">Dashboard</Link>

                    {user.role === 'Citizen' && (
                        <>
                            <Link to="/citizen/create" className="hover:text-indigo-200">Report Issue</Link>
                            <Link to="/citizen/complaints" className="hover:text-indigo-200">My Complaints</Link>
                        </>
                    )}

                    {user.role === 'Admin' && (
                        <>
                            <Link to="/admin/complaints" className="hover:text-indigo-200">Complaints</Link>
                            <Link to="/admin/workers" className="hover:text-indigo-200">Workers</Link>
                            <Link to="/admin/citizens" className="hover:text-indigo-200">Citizens</Link>
                            <Link to="/admin/categories" className="hover:text-indigo-200">Categories</Link>
                        </>
                    )}

                    {user.role === 'Worker' && (
                        <Link to="/worker/complaints" className="hover:text-indigo-200">My Assignments</Link>
                    )}

                    <Link to="/profile" className="flex items-center gap-1 hover:text-indigo-200">
                        <User className="w-4 h-4" /> Profile
                    </Link>

                    <span className="bg-indigo-600 px-3 py-1 rounded-full capitalize">
                        {user.role}
                    </span>

                    <button onClick={handleLogout}
                        className="flex items-center gap-1 bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded">
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;