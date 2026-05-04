import { useState, useEffect } from 'react';
import { useToast } from '../context/ToastContext';
import { getMyTasks, updateTaskStatus } from '../services/api';

const MyTasks = () => {
  const { addToast } = useToast();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const fetchTasks = async () => {
    try {
      const { data } = await getMyTasks();
      setTasks(data);
    } catch {
      addToast('Failed to fetch tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleComplete = async (taskId) => {
    setUpdating(taskId);
    try {
      await updateTaskStatus(taskId, 'Complete');
      addToast('Task marked as complete');
      await fetchTasks();
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to update task', 'error');
    } finally {
      setUpdating(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isOverdue = (task) => new Date(task.submissionDate) < new Date() && task.status === 'Processing';

  const processing = tasks.filter(t => t.status === 'Processing');
  const completed = tasks.filter(t => t.status === 'Complete');

  return (
    <div className="fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">My Tasks</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="glass-card rounded-xl p-6">
          <div className="text-slate-400 text-sm mb-1">Total Tasks</div>
          <span className="text-white font-medium text-lg">{tasks.length}</span>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="text-slate-400 text-sm mb-1">Processing</div>
          <span className="text-amber-400 font-medium text-lg">{processing.length}</span>
        </div>
        <div className="glass-card rounded-xl p-6">
          <div className="text-slate-400 text-sm mb-1">Completed</div>
          <span className="text-green-400 font-medium text-lg">{completed.length}</span>
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="glass-card rounded-xl p-12 text-center">
          <svg className="w-16 h-16 mx-auto text-slate-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h3 className="text-lg font-semibold text-white">No Tasks Yet</h3>
          <p className="text-slate-400 mt-2 text-sm">Tasks assigned to you will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map(task => {
            const overdue = isOverdue(task);
            return (
              <div key={task._id} className={`glass-card rounded-xl p-6 transition-all ${overdue ? 'border-red-500/30' : ''}`}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-white font-semibold text-base">{task.title}</h3>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium shrink-0 ${
                        task.status === 'Complete' ? 'bg-green-500/20 text-green-400'
                        : overdue ? 'bg-red-500/20 text-red-400'
                        : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {overdue ? 'Overdue' : task.status}
                      </span>
                    </div>
                    {task.message && (
                      <p className="text-slate-400 text-sm mb-3">{task.message}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {new Date(task.submissionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        {task.assignedByName}
                      </span>
                    </div>
                  </div>

                  {task.status === 'Processing' && (
                    <button
                      onClick={() => handleComplete(task._id)}
                      disabled={updating === task._id}
                      className="px-4 py-2 text-sm rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shrink-0"
                    >
                      {updating === task._id ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Updating...
                        </>
                      ) : 'Mark Complete'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyTasks;
