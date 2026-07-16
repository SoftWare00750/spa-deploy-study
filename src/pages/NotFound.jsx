import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-4xl font-bold text-slate-800 mb-2">404</h2>
      <p className="text-slate-600 mb-6">The route you requested does not exist in the React application.</p>
      <Link to="/" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium transition-colors">
        Return Home
      </Link>
    </div>
  );
}