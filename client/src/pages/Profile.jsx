import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-lg mx-auto mt-8 bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-indigo-700">My Profile</h2>
      
      <div className="space-y-3 text-sm">
        <p><span className="font-semibold">Name:</span> {user.name}</p>
        <p><span className="font-semibold">Email:</span> {user.email}</p>
        <p><span className="font-semibold">Mobile:</span> {user.mobile || 'N/A'}</p>
        <p><span className="font-semibold">Role:</span> <span className="capitalize">{user.role}</span></p>
      </div>
    </div>
  );
};

export default Profile;