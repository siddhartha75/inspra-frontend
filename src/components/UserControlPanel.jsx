import { useState } from 'react';
import UserControlTable from './UserControlTable';
import AssignTaskForm from './AssignTaskForm';
import ShowTasks from './ShowTasks';

const tabs = [
  { id: 'users', label: 'Users' },
  { id: 'assign', label: 'Assign Task' },
  { id: 'show', label: 'Show Tasks' },
];

const UserControlPanel = () => {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div className="fade-in">
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'users' && <UserControlTable />}
      {activeTab === 'assign' && <AssignTaskForm />}
      {activeTab === 'show' && <ShowTasks />}
    </div>
  );
};

export default UserControlPanel;
