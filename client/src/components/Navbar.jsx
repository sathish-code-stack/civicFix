import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Home, Menu, User, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    if (!user) return null;

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = () => {
        logout();
        closeMenu();
        navigate('/login');
    };

    return (
        <nav className="bg-cyan-800 text-white shadow-md">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 lg:px-12 py-4 lg:py-6">
                <Link to="/dashboard" onClick={closeMenu} className="flex items-center gap-2 text-xl font-bold">
                    <Home className="w-6 h-6" /> CivicFix
                </Link>

                <button
                    type="button"
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    aria-controls="primary-navigation"
                    className="inline-flex cursor-pointer items-center justify-center rounded p-2 hover:bg-cyan-900 md:hidden"
                >
                    {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>

                <div
                    id="primary-navigation"
                    className={`${menuOpen ? 'flex' : 'hidden'} w-full flex-col items-start gap-4 border-t border-cyan-700 pt-4 text-sm md:flex md:w-auto md:flex-row md:items-center md:gap-4 md:border-0 md:pt-0`}
                >
                    <Link to="/dashboard" onClick={closeMenu} className="hover:text-cyan-200">Dashboard</Link>

                    {user.role === 'Citizen' && (
                        <>
                            <Link to="/citizen/create" onClick={closeMenu} className="hover:text-cyan-200">Report Issue</Link>
                            <Link to="/citizen/complaints" onClick={closeMenu} className="hover:text-cyan-200">My Complaints</Link>
                        </>
                    )}

                    {user.role === 'Admin' && (
                        <>
                            <Link to="/admin/complaints" onClick={closeMenu} className="hover:text-cyan-200">Complaints</Link>
                            <Link to="/admin/workers" onClick={closeMenu} className="hover:text-cyan-200">Workers</Link>
                            <Link to="/admin/citizens" onClick={closeMenu} className="hover:text-cyan-200">Citizens</Link>
                            <Link to="/admin/categories" onClick={closeMenu} className="hover:text-cyan-200">Categories</Link>
                        </>
                    )}

                    {user.role === 'Worker' && (
                        <Link to="/worker/complaints" onClick={closeMenu} className="hover:text-cyan-200">My Assignments</Link>
                    )}

                    <Link to="/profile" onClick={closeMenu} className="flex items-center gap-1 hover:text-cyan-200">
                        <User className="w-4 h-4" /> Profile
                    </Link>

                    <span className="bg-gray-500 px-3 py-1 rounded-full capitalize">
                        {user.role}
                    </span>

                    <button type="button" onClick={handleLogout}
                        className="cursor-pointer flex items-center gap-1 bg-black hover:bg-cyan-600 px-3 py-1.5 rounded">
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;