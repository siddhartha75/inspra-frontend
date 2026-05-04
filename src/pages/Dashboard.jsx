import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import UserControlPanel from '../components/UserControlPanel';
import MyTasks from '../components/MyTasks';

const HomeView = ({ user }) => {
  const roleConfig = {
    super_admin: { label: 'Super Administrator', color: 'from-purple-500 to-blue-500', badge: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
    admin: { label: 'Administrator', color: 'from-blue-500 to-cyan-500', badge: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
    user: { label: 'Team Member', color: 'from-green-500 to-emerald-500', badge: 'bg-green-500/20 text-green-400 border-green-500/30' }
  };

  const role = roleConfig[user?.role] || roleConfig.user;

  return (
    <div className="fade-in space-y-6">
      <div className="glass-card glow-card rounded-xl p-8">
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${role.color} flex items-center justify-center text-white text-xl font-bold`}>
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Welcome, {user?.name}!</h2>
            <span className={`text-xs px-3 py-1 rounded-full border font-medium ${role.badge}`}>{role.label}</span>
          </div>
        </div>
        <p className="text-slate-400 text-sm">You're logged in to the Inspra platform. Manage your work and collaborate with your team.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card rounded-xl p-6">
          <div className="text-slate-400 text-sm mb-1">Status</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white font-medium">Active</span>
          </div>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="text-slate-400 text-sm mb-1">Role</div>
          <span className="text-white font-medium capitalize">{user?.role?.replace('_', ' ')}</span>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="text-slate-400 text-sm mb-1">Email</div>
          <span className="text-white font-medium text-sm truncate">{user?.email}</span>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const [activeView, setActiveView] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        user={user}
      />
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
          {activeView === 'home' && <HomeView user={user} />}
          {activeView === 'my-tasks' && <MyTasks />}
          {activeView === 'users' && <UserControlPanel />}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
