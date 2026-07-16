export default function WhisperBoxDeploy() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Deployment Protocol: WhisperBox E2EE</h2>
      
      <p className="text-slate-700 mb-6">
        When deploying applications with complex sub-routing (e.g., <code>/chat/:sessionId</code> or <code>/settings/keys</code>), 
        the hosting provider must be configured with a "Catch-All" route.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-700 shadow-inner">
          <div className="bg-slate-800 px-4 py-2 text-slate-300 text-sm font-mono flex justify-between">
            <span>vercel.json</span>
            <span>Vercel</span>
          </div>
          <div className="p-4">
            <pre className="text-green-400 font-mono text-sm overflow-x-auto">
{`{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}`}
            </pre>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-700 shadow-inner">
          <div className="bg-slate-800 px-4 py-2 text-slate-300 text-sm font-mono flex justify-between">
            <span>_redirects</span>
            <span>Netlify</span>
          </div>
          <div className="p-4">
            <pre className="text-green-400 font-mono text-sm overflow-x-auto">
{`# Route all traffic to index.html
/* /index.html   200`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}