import { Link } from 'react-router-dom';
import { CircleCheck, Home, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:max-w-sm">
            <Link to="/dashboard" className="flex items-center gap-2 text-lg font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600">
                <Home className="h-5 w-5" />
              </span>
              CivicFix
            </Link>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              A simple way for citizens to report local issues and help communities stay informed,
              responsive, and well maintained.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Quick links
            </h2>
            <nav className="flex flex-col gap-3 text-sm">
              <Link to="/dashboard" className="transition-colors hover:text-indigo-300">Dashboard</Link>
              <Link to="/citizen/create" className="transition-colors hover:text-indigo-300">Report an issue</Link>
              <Link to="/citizen/complaints" className="transition-colors hover:text-indigo-300">My complaints</Link>
              <Link to="/profile" className="transition-colors hover:text-indigo-300">My profile</Link>
            </nav>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              CivicFix helps you
            </h2>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <CircleCheck className="h-4 w-4 text-emerald-400" />
                Track complaint progress
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-indigo-400" />
                Submit issues securely
              </li>
              <li className="flex items-center gap-2">
                <CircleCheck className="h-4 w-4 text-emerald-400" />
                Connect with local teams
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CivicFix. All rights reserved.</p>
          <p>Building better communities, one report at a time.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;