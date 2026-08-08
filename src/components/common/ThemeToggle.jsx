import { Moon, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useApp();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${isDark ? 'bg-violet-500/80' : 'bg-slate-200'} ${className}`}
    >
      <span
        className="absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow flex items-center justify-center transition-transform duration-300"
        style={{ transform: isDark ? 'translateX(20px)' : 'translateX(0)' }}
      >
        {isDark ? <Moon size={13} className="text-violet-600" /> : <Sun size={13} className="text-amber-500" />}
      </span>
    </button>
  );
}
