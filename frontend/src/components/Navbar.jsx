import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="sticky top-0 z-40 mb-4 border-b border-slate-200/70 dark:border-slate-800/70 bg-white/70 dark:bg-slate-900/60 backdrop-blur">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-semibold">pern<span className="text-brand">SaaS</span></Link>
          <div className="hidden sm:flex gap-3">
            <Link to="/pricing" className="muted hover:text-ink dark:hover:text-slate-100">Pricing</Link>
            {user && <Link to="/dashboard" className="muted hover:text-ink dark:hover:text-slate-100">Dashboard</Link>}
            {user && <Link to="/notes" className="muted hover:text-ink dark:hover:text-slate-100">Notes</Link>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {!user ? (
            <>
              <Link to="/login" className="btn">Login</Link>
              <Link to="/register" className="btn btn-primary">Register</Link>
            </>
          ) : (
            <>
              <Link to="/account" className="btn">Account</Link>
              <button onClick={onLogout} className="btn">Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
