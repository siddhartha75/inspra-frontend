import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getAllUsers, assignTask } from '../services/api';
import MultiSelectDropdown from './MultiSelectDropdown';

const AssignTaskForm = () => {
  const { user: currentUser } = useAuth();
  const { addToast } = useToast();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [submissionDate, setSubmissionDate] = useState('');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await getAllUsers();
        setUsers(data);
      } catch {
        addToast('Failed to fetch users', 'error');
      } finally {
        setFetching(false);
      }
    };
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return addToast('Title is required', 'error');
    if (!submissionDate) return addToast('Submission date is required', 'error');
    if (selectedUsers.length === 0) return addToast('Select at least one user', 'error');

    setLoading(true);
    try {
      await assignTask({ title: title.trim(), message: message.trim(), submissionDate, assignedTo: selectedUsers });
      addToast(`Task assigned to ${selectedUsers.length} person(s)`);
      setTitle('');
      setMessage('');
      setSubmissionDate('');
      setSelectedUsers([]);
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to assign task', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="fade-in">
      <h2 className="text-2xl font-bold text-white mb-6">Assign Task</h2>

      <div className="glass-card rounded-xl p-6 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Describe the task..."
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none transition-colors text-sm resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Submission Date</label>
            <input
              type="datetime-local"
              value={submissionDate}
              onChange={e => setSubmissionDate(e.target.value)}
              min={new Date().toISOString().slice(0, 16)}
              className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white focus:border-blue-500 focus:outline-none transition-colors text-sm [color-scheme:dark]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Assign To {currentUser?.role === 'admin' ? '(Users only)' : '(Users & Admins)'}
            </label>
            <MultiSelectDropdown
              users={users}
              selected={selectedUsers}
              onChange={setSelectedUsers}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Assigning...
              </>
            ) : 'Assign Task'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AssignTaskForm;
