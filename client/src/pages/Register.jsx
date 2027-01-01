import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-indigo-700 mb-6">
          Citizen Registration
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input type="text" required className="w-full border rounded-lg px-3 py-2"
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}/>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" required className="w-full border rounded-lg px-3 py-2"
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}/>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Mobile Number</label>
            <input type="text" required className="w-full border rounded-lg px-3 py-2"
              value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })}/>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input type="password" required className="w-full border rounded-lg px-3 py-2"
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}/>
          </div>

          <button type="submit" className="w-full bg-cyan-800 hover:bg-cyan-900 cursor-pointer text-white py-2 rounded-lg font-medium">
            Register
          </button>
        </form>
        
        <p className="text-center text-sm mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;