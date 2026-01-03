import { NavLink } from 'react-router-dom';
import { FiEdit2, FiLogOut } from 'react-icons/fi';
import { apiFetch } from '../api/apiFetch';

export default function SidebarStudent() {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'bg-gray-100  py-2 text-center rounded-md font-semibold'
      : 'hover:bg-gray-50 py-2 text-center rounded-md';

  const handleLogout = async () => {
    try {
      await apiFetch('https://ton-backend/api/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Erreur lors du logout:', error);
    } finally {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
  };

  return (
    <aside className="min-h-[100vh] w-56 bg-white border-r flex flex-col justify-between">
      {/* Top */}
      <div className="p-6 space-y-6">
        {/* Dots */}
        <div className="flex gap-1">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
        </div>

        {/* Profile */}
        <NavLink
          to="/student/profile"
          className="bg-gray-100 text-[#005a8c] py-2 rounded-md flex items-center justify-center gap-2 font-semibold"
        >
          Profile <FiEdit2 size={14} />
        </NavLink>

        {/* Navigation */}
        <nav className="flex flex-col gap-2 font-medium">
          <NavLink to="/student/home" className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/student/applications" className={linkClass}>
            Applications Status
          </NavLink>
        </nav>
      </div>

      {/* Logout */}
      <div className="p-6 sticky bottom-0 bg-white">
        {' '}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-gray-500 hover:text-red-600 cursor-pointer w-full"
        >
          {' '}
          <FiLogOut /> Log out{' '}
        </button>{' '}
      </div>
    </aside>
  );
}
