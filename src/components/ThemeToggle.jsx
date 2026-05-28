import { useTheme } from '../context/ThemeContext';
import '../styles/components/ThemeToggle.css';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button 
      className="theme-toggle" 
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className="toggle-icon">{isDark ? '☀️' : '🌙'}</span>
      <span className="toggle-text">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
}