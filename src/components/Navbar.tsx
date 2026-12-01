import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';

const navLinks = [
  { name: 'Architecture', to: '/pipeline' },
  { name: 'Work', to: '/experience' },
  { name: 'Skills', to: '/credentials' },
  { name: 'Contact', to: '/contact' },
];

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') === 'dark' ? 'dark' : 'light');
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <header className="site-masthead">
      <div className="container masthead-inner">
        <Link to="/" className="masthead-name">Aditya N. Sahoo</Link>
        <nav className="masthead-links" aria-label="Main navigation">
          {navLinks.map(({ name, to }) => <NavLink key={to} to={to}>{name}</NavLink>)}
        </nav>
        <div className="masthead-actions">
          <button type="button" onClick={onOpenResume}>View CV</button>
          <button type="button" className="masthead-theme" onClick={() => setTheme(nextTheme)}
            aria-label={`Switch to ${nextTheme} theme`}>
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </div>
    </header>
  );
}
