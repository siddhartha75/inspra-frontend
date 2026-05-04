import { useState, useEffect } from 'react';
import { useToast } from '../context/ToastContext';
import { getTasks } from '../services/api';

const ShowTasks = () => {
  const { addToast } = useToast();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const { data } = await getTasks();
      setTasks(data);
    } catch {
      addToast('Failed to fetch tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isOverdue = (task) => new Date(task.submissionDate) < new Date() && task.status === 'Processing';

  return (
    <div className="fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Assigned Tasks</h2>

      <div className="glass-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">Title</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">Assigned To</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">Deadline</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-400">Assigned By</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => {
                const overdue = isOverdue(task);
                const assignee = task.assignedTo;
                return (
                  <tr key={task._id} className={`border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors ${overdue ? 'bg-red-500/5' : ''}`}>
                    <td className="px-6 py-4">
                      <div className="text-sm text-white font-medium">{task.title}</div>
                      {task.message && <div className="text-xs text-slate-500 mt-1 truncate max-w-[200px]">{task.message}</div>}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-white">{assignee?.name || 'Unknown'}</div>
                      <div className="text-xs text-slate-400">{assignee?.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        task.status === 'Complete' ? 'bg-green-500/20 text-green-400'
                        : overdue ? 'bg-red-500/20 text-red-400'
                        : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {overdue ? 'Overdue' : task.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-400">
                      {new Date(task.submissionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-white">{task.assignedByName}</div>
                    </td>
                  </tr>
                );
              })}
              {tasks.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-500">No tasks assigned yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ShowTasks;
