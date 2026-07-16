import { NavLink } from 'react-router-dom';

export default function Header() {
  // Utility for active link styling
  const navClass = ({ isActive }) => 
    `px-4 py-2 rounded-md transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`;

  return (
    <header className="bg-slate-900 text-white p-8 mb-8 shadow-md">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">SPA Routing & Deployment</h1>
          <p className="text-slate-300 text-lg">Prepared by Oluwadamilola Stephen Otunla | otunes7175@gmail.com</p>
        </div>
        
        <nav className="flex gap-2 bg-slate-950 p-1 rounded-lg">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/deploy" className={navClass}>Deployment Guide</NavLink>
        </nav>
      </div>
    </header>
  );
}