import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onMenuToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const roleBadge = {
    super_admin: { label: 'Super Admin', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
    admin: { label: 'Admin', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    user: { label: 'User', color: 'bg-slate-500/20 text-slate-400 border-slate-500/30' }
  };

  const badge = roleBadge[user?.role] || roleBadge.user;

  return (
    <nav className="h-16 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <button onClick={onMenuToggle} className="lg:hidden p-2 rounded-lg hover:bg-slate-800 text-slate-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Inspra
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-300 hidden sm:block">{user?.name}</span>
        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${badge.color}`}>
          {badge.label}
        </span>
        <button
          onClick={handleLogout}
          className="ml-2 px-4 py-2 text-sm rounded-lg bg-slate-800 hover:bg-red-600/20 hover:text-red-400 text-slate-400 border border-slate-700 hover:border-red-500/30 transition-all"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
