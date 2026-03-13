import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-bg-subtle border border-border hover:border-border-md transition-all flex items-center justify-center text-txt-2 hover:text-txt"
      aria-label="Toggle theme"
      style={{
        width: '36px',
        height: '36px',
        background: 'var(--bg-subtle)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--txt-2)'
      }}
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};

export default ThemeToggle;
