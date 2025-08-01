import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-red-400">My Academy</h1>
      <ul className="flex gap-4">
        <Link to="/" className="hover:text-red-400">Home</Link>
        <Link to="/courses" className="hover:text-red-400">Courses</Link>
        <Link to="/pricing" className="hover:text-red-400">Pricing</Link>
        {user ? (
          <>
            <Link to={`/${user.role}-dashboard`} className="hover:text-green-400">Dashboard</Link>
            <button onClick={logout} className="text-red-300">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login-student" className="hover:text-blue-300">Student Login</Link>
            <Link to="/login-teacher" className="hover:text-blue-300">Teacher Login</Link>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
