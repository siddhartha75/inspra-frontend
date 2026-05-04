import { useState, useEffect, useRef } from 'react';

const MultiSelectDropdown = ({ users, selected, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggle = (userId) => {
    onChange(
      selected.includes(userId)
        ? selected.filter(id => id !== userId)
        : [...selected, userId]
    );
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-left text-sm text-slate-300 hover:border-slate-600 transition-colors flex items-center justify-between"
      >
        <span>
          {selected.length === 0
            ? 'Select users...'
            : `${selected.length} user${selected.length > 1 ? 's' : ''} selected`}
        </span>
        <svg className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full glass-card rounded-xl border border-slate-700/50 shadow-xl max-h-60 overflow-y-auto">
          {users.length === 0 ? (
            <div className="px-4 py-3 text-sm text-slate-500">No users available</div>
          ) : (
            users.map(user => (
              <label
                key={user._id}
                className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800/50 cursor-pointer transition-colors border-b border-slate-700/30 last:border-b-0"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(user._id)}
                  onChange={() => toggle(user._id)}
                  className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-blue-500 focus:ring-offset-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white font-medium truncate">{user.name}</div>
                  <div className="text-xs text-slate-400 truncate">{user.email}</div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${
                  user.role === 'admin' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-500/20 text-slate-400'
                }`}>
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
              </label>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;
