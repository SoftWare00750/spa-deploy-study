export default function Home() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Understanding Single Page Applications</h2>
      
      <div className="prose text-slate-700 max-w-none">
        <p className="mb-4">
          A Single Page Application (SPA) loads a single HTML document (<code>index.html</code>) on the first request. 
          Subsequent user interactions, like clicking a link, do not request new HTML pages from the server.
        </p>
        
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-4">
          <h3 className="font-bold text-blue-900 mb-2">How React Router Works</h3>
          <ul className="list-disc pl-5 space-y-2 text-blue-800">
            <li>It intercepts click events on navigation links.</li>
            <li>It prevents the browser's default behavior of sending a new HTTP request to the server.</li>
            <li>It uses the browser's <strong>History API</strong> to update the URL in the address bar.</li>
            <li>It unmounts the current component and mounts the new component corresponding to the updated URL.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}